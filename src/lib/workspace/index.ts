import { warn } from "$lib/log";
import { read as readTar } from "$lib/reader/tar";
import { rootContext, wrapEntry } from "$lib/script";
import { analysisBackground, workspaceArchiveDuplicateHandling, workspacePreventUnload } from "$lib/state";
import { record } from "$lib/task";
import { fetchProgress, groupBy, prettyMethodDesc, refFromName } from "$lib/utils";
import { mappings } from "$lib/workspace/analysis/mapping";
import { type Archive, ArchiveType, fromGzip, fromTar, fromZip } from "$lib/workspace/archive";
import type { Member, Node } from "@katana-project/asm";
import {
    type Decompressor,
    readBlob,
    UnsupportedCompressionMethodError,
    type Zip,
    type Entry as ZipEntry,
} from "@katana-project/zip";
import { decompress, decompressSync } from "fflate";
import { derived, get, writable } from "svelte/store";
import {
    AnalysisState,
    analyze,
    analyzeBackground,
    analyzeSchedule,
    type CharacteristicType,
    waitForBackgroundAnalysis,
} from "./analysis";
import { transform } from "./analysis/transform";
import { archiveData, type Data, fileData, memoryData, type Named, parseName, transformData } from "./data";
import { archiveDecoder } from "./encoding";

export const enum EntryType {
    FILE = "file",
    ARCHIVE = "archive",

    // post-analysis types
    CLASS = "class",
    MEMBER = "member",
    BINARY_XML = "binary_xml",
}

// reference to an entry, useful for sidestepping Svelte's reactivity
export interface EntryRef {
    name: string;
    get value(): Entry;
}

export const entryRef = (entry: Entry): EntryRef => ({
    name: entry.name,
    get value() {
        const entry = get(entries).get(this.name);
        if (!entry) {
            throw new Error(`Entry ${this.name} not found`);
        }

        return entry;
    },
});

export interface Entry extends Named {
    type: EntryType;
    parent?: Entry;
    data: Data;
    state: AnalysisState;
}

export interface ArchiveEntry extends Entry {
    type: EntryType.ARCHIVE;
    archive: Archive;
}

export interface ClassEntry extends Entry {
    type: EntryType.CLASS | EntryType.MEMBER;
    node: Node;
    characteristics: CharacteristicType[];
}

export interface MemberEntry extends ClassEntry {
    type: EntryType.MEMBER;
    member: Member;
}

export const readDeferred = async (entry: Entry): Promise<Entry> => {
    await analyze(entry, AnalysisState.FULL);

    // preprocess class file
    if (entry.type === EntryType.CLASS || entry.type === EntryType.MEMBER) {
        entry = await transform(entry as ClassEntry);
    } else {
        // alternative path for transforming non-class entries via scripts
        const data = await entry.data.bytes();
        const transformEvt = await rootContext.dispatchEvent({
            type: "transform",
            name: entry.name,
            entry: wrapEntry(entry),
            data,
        });
        if (transformEvt.data === data) {
            return entry; // no transformation occurred
        }

        entry = { ...entry, data: transformData(entry.data, transformEvt.data) };
    }
    return entry;
};

const replaceExt = (path: string, ext: string): string => {
    const index = path.lastIndexOf(".");
    if (index !== -1) {
        path = path.substring(0, index);
    }

    return `${path}.${ext}`;
};

const utf8Encoder = new TextEncoder();
const utf8Decoder = new TextDecoder();

export const transformEntry = (entry: Entry, ext: string, value: string): Entry => {
    const name = replaceExt(entry.name, ext);

    return {
        type: EntryType.FILE,
        name,
        shortName: replaceExt(entry.shortName, ext),
        extension: ext,
        data: memoryData(name, utf8Encoder.encode(value), utf8Decoder),
        state: AnalysisState.NONE,
    };
};

export const memberEntry = (entry: ClassEntry, member: Member): MemberEntry => {
    return {
        ...entry,
        type: EntryType.MEMBER,
        parent: entry,
        get name() {
            return `${this.parent!.name}/${this.member.name.string}${this.member.type.string}`;
        },
        get shortName() {
            const nodeName = this.node.thisClass.nameEntry!.string;
            const signature = this.member.name.string + prettyMethodDesc(this.member.type.string);

            const slashIndex = nodeName.lastIndexOf("/");
            return `${slashIndex !== -1 ? nodeName.substring(slashIndex + 1) : nodeName}#${signature}`;
        },
        _data: entry.data,
        get data() {
            const signature = this.member.name.string + prettyMethodDesc(this.member.type.string);
            return {
                ...this._data,
                name: signature,
            };
        },
        set data(value: Data) {
            this._data = value;
        },
        member,
    } as MemberEntry & { _data: Data };
};

export const aliasEntry = (entry: Entry, name: string): Entry => {
    const slashIndex = name.lastIndexOf("/");
    const dotIndex = name.lastIndexOf(".");

    return {
        ...entry,
        name,
        shortName: slashIndex !== -1 ? name.substring(slashIndex + 1) : name,
        extension: dotIndex !== -1 ? name.substring(dotIndex + 1) : undefined,
        data: {
            ...entry.data,
            name,
        },
    };
};

export const classAliasEntry = (entry: ClassEntry): Entry => {
    const nodeName = entry.node.thisClass.nameEntry!.string;
    return aliasEntry(entry, `${nodeName}.class`);
};

export const entries = writable<Map<string, Entry>>(new Map());

// background analysis state updated, reanalyze
analysisBackground.subscribe(($analysisBackground) => {
    if ($analysisBackground) {
        analyzeSchedule(...Array.from(get(entries).values()));
        analyzeBackground().then();
    }
});

// discard cached analysis results when mappings change, since they can affect the structure of classes and members
mappings.subscribe(() => {
    waitForBackgroundAnalysis(() => {
        entries.update(($entries) => {
            for (const entry of $entries.values()) {
                if (entry.type === EntryType.CLASS) {
                    entry.state = AnalysisState.NONE;
                    analyzeSchedule(entry);
                }
            }
            return $entries;
        });
        return true; // re-analyze
    });
});

// ask user for confirmation if there are entries in the workspace
const unloadHandler = (e: BeforeUnloadEvent) => e.preventDefault();
derived([entries, workspacePreventUnload], (a) => a).subscribe(([$entries, $workspacePreventUnload]) => {
    window.onbeforeunload = $entries.size > 0 && $workspacePreventUnload ? unloadHandler : null;
});

export const classes = derived(entries, ($entries) => {
    return new Map(
        Array.from($entries.values())
            .filter((e) => e.extension === "class")
            .map((e) => {
                const nodeName = e.type === EntryType.CLASS ? (e as ClassEntry).node.thisClass.nameEntry?.string : null;

                // use the data name, since we don't want the prepended nested archive path
                // this will be weird when you have conflicting classes across archives, but oh well
                return [nodeName ?? e.data.name.substring(0, e.data.name.indexOf(".class")), e];
            })
    );
});

export const classRefs = derived(classes, ($classes) => {
    // FIXME: presuming every class is in the unnamed module, which is fine for decompilation but not much else
    return Array.from($classes.keys()).map((k) => refFromName(k));
});

export interface LoadResult {
    entry: Entry;
    created: boolean;
}

const ARCHIVE_EXTENSIONS_BY_TYPE: Record<string, ArchiveType> = {
    zip: ArchiveType.ZIP,
    jar: ArchiveType.ZIP,
    apk: ArchiveType.ZIP,
    xapk: ArchiveType.ZIP,
    war: ArchiveType.ZIP,
    ear: ArchiveType.ZIP,
    jmod: ArchiveType.ZIP,
    mrpack: ArchiveType.ZIP,

    gz: ArchiveType.GZIP,
    gzip: ArchiveType.GZIP,
    tgz: ArchiveType.GZIP,

    tar: ArchiveType.TAR,
};

export const ARCHIVE_EXTENSIONS = new Set(Object.keys(ARCHIVE_EXTENSIONS_BY_TYPE));
const NON_ARCHIVE_EXTENSIONS = new Set(["class", "dex", "arsc", "jpg", "png", "json"]);

const decompressAsync = (data: Uint8Array): Promise<Uint8Array> => {
    return new Promise((resolve, reject) => {
        decompress(data, (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    });
};

// the Compression Stream API seems to not like trailing junk data
// so we use fflate, which discards the data
const fflateDecompressor: Decompressor = async (method, data) => {
    if (method === 0) {
        return data; // Stored
    }
    if (method !== 8) {
        throw new UnsupportedCompressionMethodError(method);
    }

    // decompress synchronously, since moving a lot of tiny buffers to a worker will be slower than just decompressing in the main thread
    return decompressSync(data);
};

const readZip = async (blob: Blob): Promise<Zip> => {
    const zip = await readBlob(blob, {
        decoder: get(archiveDecoder),
        decompressor: fflateDecompressor,
    });
    const entries = groupBy(zip.entries, (e) => e.name);
    switch (get(workspaceArchiveDuplicateHandling)) {
        case "skip": {
            // skip duplicates with nonsensical sizes
            const toSkip = new Set<ZipEntry>();
            for (const duplicates of Array.from(entries.values())) {
                if (duplicates.length <= 1) {
                    continue;
                }

                duplicates
                    .filter((e) => e.compressedSize === 0 && e.compressedSize > blob.size)
                    .forEach((e) => toSkip.add(e));
            }

            zip.entries = zip.entries.filter((e) => !toSkip.has(e));
            break;
        }
        case "overwrite": {
            // keep only the last duplicate
            const toKeep = new Set<ZipEntry>();
            for (const duplicates of Array.from(entries.values())) {
                toKeep.add(duplicates[duplicates.length - 1]);
            }

            zip.entries = zip.entries.filter((e) => toKeep.has(e));
            break;
        }
        case "rename": {
            // rename duplicates
            for (const duplicates of Array.from(entries.values())) {
                if (duplicates.length <= 1) {
                    continue;
                }

                for (let i = 0; i < duplicates.length; i++) {
                    const e = duplicates[i];

                    const dotIndex = e.name.lastIndexOf(".");
                    if (dotIndex !== -1) {
                        e.name = `${e.name.substring(0, dotIndex)}_${i}${e.name.substring(dotIndex)}`;
                    } else {
                        e.name = `${e.name}_${i}`;
                    }
                }
            }
            break;
        }
    }

    return zip;
};

const checkArchiveType = async (d: Data): Promise<ArchiveType | null> => {
    const dotIndex = d.name.lastIndexOf(".");
    if (dotIndex !== -1) {
        const ext = d.name.substring(dotIndex + 1).toLowerCase();
        const type = ARCHIVE_EXTENSIONS_BY_TYPE[ext];
        if (type) {
            return type;
        }
    }

    try {
        const blob = await d.blob();
        let header = await blob.slice(0, 4).arrayBuffer();
        let headerView = new Uint8Array(header);

        if (
            headerView[0] === 0x50 && // P
            headerView[1] === 0x4b && // K
            (headerView[2] === 0x03 || headerView[2] === 0x01 || headerView[2] === 0x05) &&
            (headerView[3] === 0x04 || headerView[3] === 0x02 || headerView[3] === 0x06)
        ) {
            // this will not work for ZIP files with leading junk before the first header
            // have a proper file extension for those, I guess?

            // local file header signature: 50 4b 03 04
            // central directory header signature: 50 4b 01 02
            // end of central directory record signature: 50 4b 05 06
            return ArchiveType.ZIP;
        } else if (headerView[0] === 0x1f && headerView[1] === 0x8b) {
            // https://en.wikipedia.org/wiki/Gzip#File_structure
            // magic number: 1f 8b
            return ArchiveType.GZIP;
        } else if (blob.size >= 262) {
            // move header window for ustar check, since it is not at the start of the file
            header = await blob.slice(257, 262).arrayBuffer();
            headerView = new Uint8Array(header);

            if (
                headerView[0] === 0x75 && // u
                headerView[1] === 0x73 && // s
                headerView[2] === 0x74 && // t
                headerView[3] === 0x61 && // a
                headerView[4] === 0x72 // r
            ) {
                return ArchiveType.TAR;
            }
        }
    } catch (e) {
        // decompression error? ignore
    }

    return null;
};

const readArchive = async (data: Data, type: ArchiveType | null): Promise<Archive> => {
    if (!type) {
        type = await checkArchiveType(data);
        if (!type) {
            throw new Error(`Failed to determine archive type for ${data.name}`);
        }
    }

    switch (type) {
        case ArchiveType.ZIP:
            return fromZip(await readZip(await data.blob()), data.name);
        case ArchiveType.GZIP:
            const bytes = await data.bytes();
            return fromGzip(await decompressAsync(bytes), bytes, data.name);
        case ArchiveType.TAR:
            return fromTar(await readTar(await data.blob()), data.name);
    }
};

const load0 = async (entries: Map<string, Entry>, d: Data, parent?: Entry): Promise<LoadResult[]> => {
    const name = parent ? `${parent.name}/${d.name}` : d.name;

    const dupeEntry = entries.get(name);
    if (dupeEntry) {
        return [{ entry: dupeEntry, created: false }];
    }

    const results: LoadResult[] = [];

    let entry: Entry = {
        ...parseName(name),
        type: EntryType.FILE,
        parent,
        data: d,
        state: AnalysisState.NONE,
    };

    // perf: filter out some extensions that definitely will not house ZIPs
    // if they do, it's likely a result of obfuscation and don't contain much value
    const extensionOrEmpty = entry.extension ?? "";

    let archiveType: ArchiveType | null = null;
    if (
        ARCHIVE_EXTENSIONS.has(extensionOrEmpty) ||
        (!NON_ARCHIVE_EXTENSIONS.has(extensionOrEmpty) && (archiveType = await checkArchiveType(d)))
    ) {
        try {
            const archiveEntry = entry as ArchiveEntry;
            archiveEntry.archive = await readArchive(d, archiveType);
            archiveEntry.state = AnalysisState.FULL;
            archiveEntry.type = EntryType.ARCHIVE;

            // expand archives into workspace
            for (const arcEntry of await archiveData(archiveEntry.archive)) {
                results.push(...(await load0(entries, arcEntry, entry)));
            }
        } catch (e) {
            warn(`failed to read archive-like entry ${entry.name}`, e);
        }
    } else {
        analyzeSchedule(entry);
    }

    results.push({ entry, created: true });
    return results;
};

export const load = async (...d: Data[]): Promise<LoadResult[]> => {
    const entries0 = get(entries);
    const results = (await Promise.all(d.map((data) => load0(entries0, data)))).flat();

    const anyCreated = results.some((r) => r.created);
    if (anyCreated) {
        entries.update(($entries) => {
            for (const { entry, created } of results) {
                if (created) {
                    $entries.set(entry.name, entry);
                }
            }
            return $entries;
        });
    }

    analyzeBackground().then();
    return results;
};

export const loadFile = async (f: File): Promise<LoadResult[]> => {
    return load(fileData(f));
};

export const loadArchive = async (f: File): Promise<LoadResult[]> => {
    return load(...(await archiveData(await readArchive(fileData(f), null))));
};

export const loadRemote = async (
    url: string,
    name: string | null = null,
    onProgress: (loaded: number, total: number) => void = () => {}
): Promise<LoadResult[]> => {
    const res = await fetchProgress(url, onProgress);
    if (!name) {
        name = new URL(url).pathname.split("/").pop() ?? null;
        if (!name?.includes(".")) {
            // no extension
            name = "input.jar";
        }
    }

    return load(memoryData(name, res));
};

export const remove = (name: string) => {
    entries.update(($entries) => {
        $entries.delete(name);
        return $entries;
    });
};

export const clear = () => {
    entries.update(($entries) => {
        $entries.clear();
        return $entries;
    });

    // force Svelte to dump derived store values?
    entries.update(($entries) => $entries);
};

// PWA file handler
// @ts-ignore - experimental APIs
if (window.launchQueue) {
    // @ts-ignore
    window.launchQueue.setConsumer((launchParams) => {
        if (launchParams.files) {
            for (const handle of launchParams.files) {
                if (handle.kind === "file") {
                    handle.getFile().then((f: File) => record("task.load", f.name, () => loadFile(f)));
                }
            }
        }
    });
}
