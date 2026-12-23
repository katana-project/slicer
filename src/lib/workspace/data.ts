import { Zip as FFZip, ZipPassThrough } from "fflate";
import { get } from "svelte/store";
import type { Archive, ArchiveEntry } from "./archive";
import { decoder } from "./encoding";

export interface BlobLike {
    stream(): Promise<ReadableStream<Uint8Array>>;
    bytes(): Promise<Uint8Array>;
    text(): Promise<string>;
    blob(): Promise<Blob>;
}

export interface Named {
    name: string;
    shortName: string;
    extension?: string;
}

export const parseName = (name: string): Named => {
    if (name.endsWith("/")) {
        // some obfuscators make non-directory ZIP entries with a trailing separator, remove it
        name = name.substring(0, name.length - 1);
    }

    let shortName = name;

    const slashIndex = name.lastIndexOf("/");
    if (slashIndex !== -1) {
        shortName = name.substring(slashIndex + 1);
    }

    let extension: string | undefined;

    const dotIndex = shortName.lastIndexOf(".");
    if (dotIndex !== -1) {
        extension = shortName.substring(dotIndex + 1).toLowerCase();
    }

    return { name, shortName, extension };
};

export const enum DataType {
    FILE,
    ARCHIVE,
    MEMORY,
    REMOTE,
}

export interface Data extends BlobLike {
    type: DataType;
    name: string;
    size: number;
    lastModified?: Date;
}

export interface FileData extends Data {
    type: DataType.FILE;
    file: File;
}

export const fileData = (file: File, name: string = file.name): FileData => {
    return {
        type: DataType.FILE,
        name,
        file,
        size: file.size,
        lastModified: new Date(file.lastModified),
        stream(): Promise<ReadableStream<Uint8Array>> {
            return Promise.resolve(file.stream());
        },
        async bytes(): Promise<Uint8Array> {
            return new Uint8Array(await file.arrayBuffer());
        },
        async text(): Promise<string> {
            return get(decoder).decode(await this.bytes());
        },
        blob(): Promise<Blob> {
            return Promise.resolve(file);
        },
    };
};

export interface ArchiveEntryData extends Data {
    type: DataType.ARCHIVE;
    entry: ArchiveEntry;
}

export const archiveData = async (arc: Archive): Promise<ArchiveEntryData[]> => {
    const result: ArchiveEntryData[] = [];
    for (const entry of arc.entries) {
        result.push({
            type: DataType.ARCHIVE,
            name: entry.name,
            size: entry.size,
            lastModified: entry.lastModified,
            entry,
            async stream(): Promise<ReadableStream<Uint8Array>> {
                return entry.bytes().then((bytes) => {
                    return new ReadableStream({
                        start(controller) {
                            controller.enqueue(bytes);
                            controller.close();
                        },
                    });
                });
            },
            async bytes(): Promise<Uint8Array> {
                return entry.bytes();
            },
            async text(): Promise<string> {
                const bytes = await entry.bytes();
                return get(decoder).decode(bytes);
            },
            async blob(): Promise<Blob> {
                const bytes = await entry.bytes();
                return new Blob([bytes as Uint8Array<ArrayBuffer>]);
            },
        });
    }

    return result;
};

export interface MemoryData extends Data {
    type: DataType.MEMORY;
    data: Uint8Array | Blob;
}

export const memoryData = (
    name: string,
    data: Blob | Uint8Array,
    dataDecoder: TextDecoder = get(decoder)
): MemoryData => {
    return {
        type: DataType.MEMORY,
        name,
        data,
        size: data instanceof Blob ? data.size : data.length,
        async stream(): Promise<ReadableStream<Uint8Array>> {
            if (data instanceof Blob) {
                return data.stream();
            }

            return new ReadableStream({
                start(controller) {
                    controller.enqueue(data);
                    controller.close();
                },
            });
        },
        async bytes(): Promise<Uint8Array> {
            return data instanceof Blob ? data.bytes() : data;
        },
        async text(): Promise<string> {
            return dataDecoder.decode(await this.bytes());
        },
        async blob(): Promise<Blob> {
            return data instanceof Blob ? data : new Blob([data as Uint8Array<ArrayBuffer>]);
        },
    };
};

export interface RemoteData extends Data {
    type: DataType.REMOTE;
    url: string;
}

export const remoteData = async (name: string, url: string): Promise<RemoteData> => {
    const res = await fetch(url, { method: "HEAD" });
    let size = 0;
    if (res.headers.has("content-length")) {
        size = parseInt(res.headers.get("content-length") || "0", 10);
    }

    return {
        type: DataType.REMOTE,
        name,
        url,
        size,
        async stream(): Promise<ReadableStream<Uint8Array>> {
            const res = await fetch(url);
            return res.body as ReadableStream<Uint8Array>;
        },
        async bytes(): Promise<Uint8Array> {
            const res = await fetch(url);
            return new Uint8Array(await res.arrayBuffer());
        },
        async text(): Promise<string> {
            const res = await fetch(url);
            return await res.text();
        },
        async blob(): Promise<Blob> {
            const res = await fetch(url);
            return await res.blob();
        },
    };
};

const utf8Encoder = new TextEncoder();
const utf8Decoder = new TextDecoder();
export const textMemoryData = (name: string, text: string): MemoryData => {
    return memoryData(name, utf8Encoder.encode(text), utf8Decoder);
};

export interface TransformData extends MemoryData {
    origin: Data;
}

export const transformData = (origin: Data, data: Uint8Array): TransformData => {
    return { ...memoryData(origin.name, data), origin };
};

export const unwrapTransforms = (data: Data): Data => {
    let current: Data = data;
    while ("origin" in current) {
        current = (current as TransformData).origin;
    }

    return current;
};

export const zipStream = async (
    data: Iterable<Data> | AsyncIterable<Data>,
    onFailure?: (data: Data, error: any) => void
): Promise<{ handle: FileSystemFileHandle; destroy: () => Promise<void> }> => {
    const root = await navigator.storage.getDirectory();
    const draftHandle = await root.getFileHandle(`${Date.now()}.zip`, { create: true });

    const stream = await draftHandle.createWritable();
    await new Promise((resolve, reject) => {
        const zip = new FFZip((err, arr, final) => {
            if (err) {
                reject(err);
            } else {
                stream.write(arr);
                if (final) {
                    stream.close().then(resolve);
                }
            }
        });
        (async () => {
            for await (const item of data) {
                try {
                    const entry = new ZipPassThrough(item.name);
                    const bytes = await item.bytes();
                    zip.add(entry);
                    entry.push(bytes, true);
                } catch (e) {
                    onFailure?.(item, e);
                }
            }
            zip.end();
        })();
    });

    return {
        handle: draftHandle,
        destroy: async () => {
            await root.removeEntry(draftHandle.name);
        },
    };
};
