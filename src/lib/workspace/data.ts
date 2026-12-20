import { escapeNonPrintable, uniqueBy } from "$lib/utils";
import type { Entry, Zip } from "@katana-project/zip";
import { Zip as FFZip, ZipPassThrough } from "fflate";
import { get } from "svelte/store";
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
    ARCHIVE_ZIP,
    ARCHIVE_SINGLE_FILE,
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

export type ArchiveType = "zip" | "gzip";
export interface Archive {
    type: ArchiveType;
    name: string;
    entryCount: number;
}

export interface ZipArchive extends Archive {
    type: "zip";
    zip: Zip;
}

export interface SingleFileArchive extends Archive {
    type: "gzip";
    bytes: Uint8Array;
}

export interface ArchiveEntryData extends Data {
    type: DataType.ARCHIVE_ZIP | DataType.ARCHIVE_SINGLE_FILE;
    parent: Archive;
}

export interface ZipData extends ArchiveEntryData {
    type: DataType.ARCHIVE_ZIP;
    parent: ZipArchive;
    entry: Entry;
}

const zipData = async (arc: ZipArchive): Promise<ZipData[]> => {
    return uniqueBy(
        arc.zip.entries
            .filter((v) => !v.isDirectory)
            .map((v) => {
                return {
                    type: DataType.ARCHIVE_ZIP,
                    name: escapeNonPrintable(v.fileName || v.name),
                    parent: arc,
                    entry: v,
                    size: v.compressedSize,
                    lastModified: v.lastModDate,
                    async stream(): Promise<ReadableStream<Uint8Array>> {
                        return (await v.blob()).stream();
                    },
                    bytes(): Promise<Uint8Array> {
                        return v.bytes();
                    },
                    async text(): Promise<string> {
                        return get(decoder).decode(await this.bytes());
                    },
                    blob(): Promise<Blob> {
                        return v.blob();
                    },
                };
            }),
        (e) => e.name
    );
};

export const archiveData = async (arc: Archive): Promise<ArchiveEntryData[]> => {
    switch (arc.type) {
        case "zip":
            return zipData(arc as ZipArchive);
        case "gzip":
            const sfArc = arc as SingleFileArchive;
            const dotIndex = sfArc.name.lastIndexOf(".");
            const nameWithoutExtension = dotIndex !== -1 ? sfArc.name.substring(0, dotIndex) : sfArc.name;
            return [
                {
                    type: DataType.ARCHIVE_SINGLE_FILE,
                    name: nameWithoutExtension,
                    parent: sfArc,
                    size: sfArc.bytes.length,
                    async stream(): Promise<ReadableStream<Uint8Array>> {
                        return new ReadableStream({
                            start(controller) {
                                controller.enqueue(sfArc.bytes);
                                controller.close();
                            },
                        });
                    },
                    async bytes(): Promise<Uint8Array> {
                        return sfArc.bytes;
                    },
                    async text(): Promise<string> {
                        return get(decoder).decode(await this.bytes());
                    },
                    async blob(): Promise<Blob> {
                        return new Blob([sfArc.bytes as Uint8Array<ArrayBuffer>]);
                    },
                },
            ];
    }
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
