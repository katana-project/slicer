const BLOCK_SIZE = 512;
const decoder = new TextDecoder();

export interface TarEntry {
    name: string;
    type: TarEntryType;
    size: number;
    lastModified: Date;
    bytes(): Promise<Uint8Array>;
}

export enum TarEntryType {
    File = "file",
    HardLink = "hard-link",
    SymbolicLink = "symbolic-link",
    CharacterDevice = "character-device",
    BlockDevice = "block-device",
    Directory = "directory",
    FIFO = "fifo",
    Other = "other",
}

const readString = (header: DataView, start: number, length: number): string => {
    const bytes = new Uint8Array(header.buffer, header.byteOffset + start, length);
    const end = bytes.indexOf(0);
    return decoder.decode(end === -1 ? bytes : bytes.subarray(0, end));
};

const readNumber = (header: DataView, start: number, length: number): number => {
    let value: bigint;

    if ((header.getUint8(start) & 0x80) !== 0) {
        if ((header.getUint8(start) & 0x40) !== 0) {
            throw new Error("Negative TAR numbers are not supported");
        }

        value = BigInt(header.getUint8(start) & 0x3f);
        for (let i = 1; i < length; i++) {
            value = (value << 8n) | BigInt(header.getUint8(start + i));
        }
    } else {
        const bytes = new Uint8Array(header.buffer, header.byteOffset + start, length);
        const text = decoder
            .decode(bytes)
            .replace(/[\0 ]+$/g, "")
            .trimStart();
        if (!text) return 0;
        if (!/^[0-7]+$/.test(text)) {
            throw new Error(`Invalid TAR number: ${text}`);
        }
        value = BigInt(`0o${text}`);
    }

    if (value > BigInt(Number.MAX_SAFE_INTEGER)) {
        throw new Error("TAR entry is too large to address safely");
    }
    return Number(value);
};

const dateFromSeconds = (seconds: number): Date => {
    const date = new Date(seconds * 1000);
    if (!Number.isFinite(date.getTime())) {
        return new Date(0); // fallback to epoch if the date is invalid
    }
    return date;
};

const isZeroed = (header: DataView): boolean => {
    for (let i = 0; i < header.byteLength; i++) {
        if (header.getUint8(i) !== 0) return false;
    }
    return true;
};

const getEntryType = (type: number): TarEntryType => {
    switch (type) {
        case 0:
        case 48:
        case 55: // contiguous file
            return TarEntryType.File;
        case 49:
            return TarEntryType.HardLink;
        case 50:
            return TarEntryType.SymbolicLink;
        case 51:
            return TarEntryType.CharacterDevice;
        case 52:
            return TarEntryType.BlockDevice;
        case 53:
            return TarEntryType.Directory;
        case 54:
            return TarEntryType.FIFO;
        default:
            return TarEntryType.Other;
    }
};

export const read = async (blob: Blob): Promise<TarEntry[]> => {
    const entries: TarEntry[] = [];
    let offset = 0;

    while (offset < blob.size) {
        if (blob.size - offset < BLOCK_SIZE) break;

        const header = new DataView(await blob.slice(offset, offset + BLOCK_SIZE).arrayBuffer());
        if (isZeroed(header)) break;

        const size = readNumber(header, 124, 12);
        const dataOffset = offset + BLOCK_SIZE;
        if (size > blob.size - dataOffset) break;

        const prefix = readString(header, 345, 155);
        const name = readString(header, 0, 100);
        const lastModified = dateFromSeconds(readNumber(header, 136, 12));

        entries.push({
            name: prefix ? `${prefix}/${name}` : name,
            type: getEntryType(header.getUint8(156)),
            size,
            lastModified,
            bytes: () =>
                blob
                    .slice(dataOffset, dataOffset + size)
                    .arrayBuffer()
                    .then((buf) => new Uint8Array(buf)),
        });

        offset = dataOffset + Math.ceil(size / BLOCK_SIZE) * BLOCK_SIZE;
    }

    return entries;
};
