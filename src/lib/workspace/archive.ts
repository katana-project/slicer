import { type TarEntry, TarEntryType } from "$lib/reader/tar";
import { escapeNonPrintable, uniqueBy } from "$lib/utils";
import type { Zip } from "@katana-project/zip";

export enum CompressionMethod {
    NONE = "none",
    DEFLATE = "deflate",
    GZIP = "gzip",
    UNKNOWN = "unknown",
}

export interface ArchiveEntry {
    parent: Archive;
    name: string;
    crc32?: number;
    lastModified?: Date;
    size: number;
    compressedSize: number;
    compressionMethod: CompressionMethod;
    bytes(): Promise<Uint8Array>;
}

export enum ArchiveType {
    ZIP = "zip",
    GZIP = "gzip",
    TAR = "tar",
}

export interface Archive {
    type: ArchiveType;
    name: string;
    entries: ArchiveEntry[];
}

export const fromZip = (zip: Zip, name: string): Archive => {
    const arc: Archive = {
        type: ArchiveType.ZIP,
        name,
        entries: [],
    };

    for (const entry of zip.entries) {
        if (entry.isDirectory) {
            continue;
        }

        const cm = entry.compressionMethod;
        arc.entries.push({
            parent: arc,
            name: escapeNonPrintable(entry.fileName || entry.name),
            crc32: entry.crc32,
            lastModified: entry.lastModDate,
            size: entry.uncompressedSize,
            compressedSize: entry.compressedSize,
            compressionMethod:
                cm === 0 ? CompressionMethod.NONE : cm === 8 ? CompressionMethod.DEFLATE : CompressionMethod.UNKNOWN,
            bytes: () => entry.bytes(),
        });
    }

    zip.entries = uniqueBy(zip.entries, (e) => e.name);
    return arc;
};

export const fromGzip = (uncompressed: Uint8Array, compressed: Uint8Array, name: string): Archive => {
    const arc: Archive = {
        type: ArchiveType.GZIP,
        name,
        entries: [],
    };

    const dotIndex = name.lastIndexOf(".");
    const nameWithoutExtension = dotIndex !== -1 ? name.substring(0, dotIndex) : name;
    arc.entries.push({
        parent: arc,
        name: nameWithoutExtension,
        size: uncompressed.length,
        compressedSize: compressed.length,
        compressionMethod: CompressionMethod.GZIP,
        bytes: async () => uncompressed,
    });

    return arc;
};

export const fromTar = (tar: TarEntry[], name: string): Archive => {
    const arc: Archive = {
        type: ArchiveType.TAR,
        name,
        entries: [],
    };

    for (const entry of tar) {
        if (entry.type === TarEntryType.Directory) {
            continue;
        }

        arc.entries.push({
            parent: arc,
            name: escapeNonPrintable(entry.name),
            lastModified: entry.lastModified,
            size: entry.size,
            compressedSize: entry.size,
            compressionMethod: CompressionMethod.NONE,
            bytes: () => entry.bytes(),
        });
    }

    return arc;
};
