import { disassembleEntry, type Disassembler } from "$lib/disasm";
import { tl } from "$lib/i18n";
import { error } from "$lib/log";
import { workers } from "$lib/reader";
import { MappingType } from "$lib/reader/mappings";
import {
    displayName,
    load as loadScript,
    type ProtoScript,
    read as readScript,
    reload as reloadScript,
    remove as removeScript,
    ScriptState,
    unload as unloadScript,
} from "$lib/script";
import { dismissedToasts, projectMode, urlRemote, urlRemoteFile } from "$lib/state";
import {
    clear as clearTabs,
    current as currentTab,
    move as moveTab,
    open as openTab,
    openUnscoped as openUnscopedTab,
    remove as removeTab,
    type Tab,
    type TabDefinition,
    TabPosition,
    tabs,
    type TabTypeOrDynamic,
    updatePane,
} from "$lib/tab";
import {
    add as addTask,
    create as createTask,
    phase as phaseTask,
    record,
    recordProgress,
    recordTimed,
    recordTimedProgress,
    remove as removeTask,
    type Task,
} from "$lib/task";
import {
    base64Encode,
    chunk,
    distribute,
    downloadBlob,
    fetchProgress,
    humanSize,
    partition,
    readFiles,
    timestampFile,
    truncate,
} from "$lib/utils";
import {
    ARCHIVE_EXTENSIONS,
    type ClassEntry,
    clear as clearWs,
    type Entry,
    EntryType,
    loadArchive,
    loadFile,
    loadRemote,
    type LoadResult,
    load as loadWs,
    readDeferred,
    remove as removeWs,
} from "$lib/workspace";
import { mappings } from "$lib/workspace/analysis/mapping";
import { type Data, fileData, memoryData, textMemoryData, zipStream } from "$lib/workspace/data";
import { getExtension as getMappingsExtension, write as writeMappings } from "$lib/writer/mappings";
import { Channel } from "queueable";
import { toast } from "svelte-sonner";
import { get } from "svelte/store";
import type { EventHandler } from "./";

// one hell of a file that responds to basically all essential actions as signalled by the UI

const toastAdd = async (created: LoadResult[], skipped: LoadResult[], time: number): Promise<void> => {
    if (skipped.length > 0) {
        if (skipped.length <= 5) {
            for (const result of skipped) {
                toast.info(tl("toast.info.title.duplicate.single"), {
                    description: tl("toast.info.duplicate.single", result.entry.name),
                });
            }
        } else {
            // don't spam toasts for more than 5 entries
            toast.info(tl("toast.info.title.duplicate.multiple"), {
                description: tl("toast.info.duplicate.multiple", skipped.length),
            });
        }
    }
    if (created.length > 0) {
        toast.success(tl("toast.success.title.add"), {
            description: tl(
                created.length === 1 ? "toast.success.add.single" : "toast.success.add.multiple",
                created.length === 1 ? created[0].entry.name : created.length,
                time
            ),
        });
    }
};

const remoteProgress = (task: Task, url: string): ((loaded: number, total: number) => void) => {
    return (loaded, total) => {
        if (total === -1) {
            // total size unknown
            task.desc.set(`${url} (${humanSize(loaded)})`);
            task.progress = undefined; // indeterminate
        } else {
            task.desc.set(`${url} (${humanSize(loaded)}/${humanSize(total)})`);
            task.progress?.set((loaded / total) * 100);
        }
    };
};

const isToastDismissed = (key: string): boolean => {
    return get(dismissedToasts).includes(key);
};

const dismissToast = (key: string) => {
    dismissedToasts.update(($dismissedToasts) => {
        if (!$dismissedToasts.includes(key)) {
            return [...$dismissedToasts, key];
        }

        return $dismissedToasts;
    });
};

const dirHandleToFiles = async (dirHandle: FileSystemDirectoryHandle): Promise<Map<string, File>> => {
    const files = new Map<string, File>();

    for await (const [name, handle] of dirHandle.entries()) {
        if (handle.kind === "file") {
            files.set(name, await handle.getFile());
        } else if (handle.kind === "directory") {
            const subFiles = await dirHandleToFiles(handle);
            for (const [subName, subFile] of subFiles) {
                files.set(`${name}/${subName}`, subFile);
            }
        }
    }

    return files;
};

export default {
    async load(): Promise<void> {
        const files = await readFiles(
            Array.from(ARCHIVE_EXTENSIONS.values())
                .map((e) => `.${e}`)
                .join(","),
            true
        );
        if (files.length === 0) {
            return;
        }

        const results = await Promise.all(
            files.map((f) =>
                recordTimed("task.load", f.name, async () => {
                    try {
                        return await loadArchive(f);
                    } catch (e) {
                        error(`failed to read archive ${f.name}`, e);
                        toast.error(tl("toast.error.title.generic"), {
                            description: tl("toast.error.load", f.name),
                        });
                    }

                    return [];
                })
            )
        );

        const time = results.reduce((acc, v) => acc + v.time, 0);
        const [created, skipped] = partition(
            results.flatMap((r) => r.result),
            (r) => r.created
        );
        if (skipped.length > 0) {
            if (skipped.length <= 5) {
                for (const result of skipped) {
                    toast.info(tl("toast.info.title.duplicate.single"), {
                        description: tl("toast.info.duplicate.single", result.entry.name),
                    });
                }
            } else {
                // don't spam toasts for more than 5 entries
                toast.info(tl("toast.info.title.duplicate.multiple"), {
                    description: tl("toast.info.duplicate.multiple", skipped.length),
                });
            }
        }
        if (created.length > 0) {
            toast.success(tl("toast.success.title.load"), {
                description: tl(
                    created.length === 1 ? "toast.success.load.single" : "toast.success.load.multiple",
                    created.length,
                    time
                ),
            });
        }
    },
    async add(files?: File[]): Promise<void> {
        if (!files) {
            files = await readFiles("", true);
        }

        if (files.length === 0) {
            return;
        }

        const results = await Promise.all(files.map((f) => recordTimed("task.add", f.name, () => loadFile(f))));

        const time = results.reduce((acc, v) => acc + v.time, 0);
        const [created, skipped] = partition(
            results.flatMap((r) => r.result),
            (r) => r.created
        );
        await toastAdd(created, skipped, time);
    },
    async addDirectory(): Promise<void> {
        if (!("showDirectoryPicker" in window)) {
            toast.error(tl("toast.error.title.generic"), {
                description: tl("toast.error.directory-picker.unsupported"),
            });
            return;
        }

        let dirHandle: FileSystemDirectoryHandle;
        try {
            dirHandle = await (window as any).showDirectoryPicker();
        } catch (e) {
            toast.error(tl("toast.error.title.generic"), {
                description: tl("toast.error.directory-picker.denied"),
            });
            return;
        }

        const files = await dirHandleToFiles(dirHandle);
        if (files.size === 0) {
            return;
        }

        const { result, time } = await recordTimed("task.add", dirHandle.name, () => {
            return loadWs(...Array.from(files.entries()).map(([name, file]) => fileData(file, name)));
        });

        const [created, skipped] = partition(result, (r) => r.created);
        await toastAdd(created, skipped, time);
    },
    async addRemote(url: string): Promise<void> {
        const { time, result } = await recordTimedProgress("task.add", url, async (task) => {
            try {
                return await loadRemote(url, null, remoteProgress(task, url));
            } catch (e) {
                error(`failed to load remote url ${url}`, e);
                toast.error(tl("toast.error.title.generic"), {
                    description: tl("toast.error.load-remote", url),
                });
            }

            return null;
        });

        if (result === null) {
            return;
        }

        // append to list of loaded remote URLs, for shareable links
        urlRemote.update(($urlRemote) => {
            if (!$urlRemote.includes(url)) {
                return [...$urlRemote, url];
            }
            return $urlRemote;
        });

        const [created, skipped] = partition(result, (r) => r.created);
        await toastAdd(created, skipped, time);
    },
    async open(entry: Entry, tabType?: TabTypeOrDynamic): Promise<void> {
        try {
            await openTab(entry, tabType);
        } catch (e) {
            toast.error(tl("toast.error.title.generic"), {
                description: tl("toast.error.open", entry.name),
            });
        }
    },
    async openUnscoped(def: TabDefinition, position: TabPosition, move: boolean): Promise<void> {
        const tab = await openUnscopedTab(def, position);
        if (move) {
            moveTab(tab, position);
        }
        updatePane(tab.position, true);
    },
    async remove(entries: Entry[]): Promise<void> {
        const names = new Set(entries.map((e) => e.name));

        entries.forEach((e) => removeWs(e.name));
        for (const tab of get(tabs).values()) {
            if (tab.entry && names.has(tab.entry.name)) {
                removeTab(tab);
            }
        }

        toast.success(tl("toast.success.title.delete"), {
            description:
                entries.length === 1
                    ? tl("toast.success.delete.single", entries[0].name)
                    : tl("toast.success.delete.multiple", entries.length),
        });
    },
    async export(entries?: Entry[], disasm?: Disassembler): Promise<void> {
        if (!entries) {
            const entry = get(currentTab)?.entry;
            if (!entry) {
                return;
            }

            entries = [entry];
        }

        if (entries.length === 1) {
            const entry = entries[0];

            return record("task.export", entry.name, async () => {
                try {
                    let entry0 = await readDeferred(entry);
                    if (entry.type === EntryType.CLASS && disasm) {
                        entry0 = await record("task.disasm", entry.name, () =>
                            disassembleEntry(entry as ClassEntry, disasm)
                        );
                    }

                    return downloadBlob(entry0.shortName, await entry0.data.blob());
                } catch (e) {
                    error(`failed to read entry ${entry.name}`, e);
                    toast.error(tl("toast.error.title.generic"), {
                        description: tl("toast.error.read", entry.name),
                    });
                }
            });
        }

        // evenly distribute classes for more efficient disassembly
        if (disasm) {
            const [classes, others] = partition(entries, (e) => e.type === EntryType.CLASS);
            entries = distribute(classes, others);
        }

        return recordProgress("task.export", null, async (exportTask) => {
            const channel = new Channel<Data>();
            const chunks = chunk(entries, Math.ceil(entries.length / (disasm?.concurrency ?? 1)));

            let count = 0;
            const promises = chunks.map(async (chunk) => {
                const task = addTask(createTask("task.read", null));

                for (let entry of chunk) {
                    entry = await readDeferred(entry);

                    const disassemble = disasm && entry.type === EntryType.CLASS;
                    task.desc.set(entry.name);
                    task.name.set(disassemble ? "task.disasm" : "task.read");

                    if (disassemble) {
                        entry = await disassembleEntry(entry as ClassEntry, disasm);
                    }

                    // finished with entry
                    count++;
                    phaseTask(task);

                    // exclude archives that have been expanded
                    if (entry.type !== EntryType.ARCHIVE || !entries.some((e) => e.parent === entry)) {
                        channel.push({ ...entry.data, name: entry.name }).then(); // we don't care about the result
                    }

                    exportTask.desc.set(`${count}/${entries.length}`);
                    exportTask.progress?.set((count / entries.length) * 100);
                }

                removeTask(task, false);
            });

            Promise.all(promises).finally(() => channel.return());
            const { handle, destroy } = await zipStream(channel, (data, e) => {
                error(`failed to read entry ${data.name}`, e);
                toast.error(tl("toast.error.title.generic"), {
                    description: tl("toast.error.read", data.name),
                });
            });

            exportTask.desc.set(`${entries.length}`);
            try {
                return await downloadBlob(
                    `export-${disasm?.id || "raw"}-${timestampFile()}.zip`,
                    await handle.getFile()
                );
            } finally {
                await destroy();
            }
        });
    },
    clear(): void {
        clearWs();
        clearTabs();

        // clear search params, no more entries to open remotely
        urlRemote.set([]);
        urlRemoteFile.set(null);
    },
    close(tab: Tab | undefined = get(currentTab) ?? undefined): void {
        if (tab) {
            removeTab(tab);
        }
    },
    async loadMappings(data?: Data, src?: string, dst?: string): Promise<void> {
        if (!data) {
            if (!navigator.clipboard) {
                toast.error(tl("toast.error.title.generic"), {
                    description: tl("toast.error.clipboard.unsupported"),
                });
                return;
            }

            try {
                const clipData = await navigator.clipboard.readText();

                data = textMemoryData("clipboard", clipData);
            } catch (e) {
                toast.error(tl("toast.error.title.generic"), {
                    description: tl("toast.error.clipboard.denied"),
                });
                return;
            }
        }

        try {
            const text = await data.text();

            const newMappings = await workers.instance().task((w) => w.mappings(text, src, dst));
            mappings.update(($mappings) => {
                $mappings.merge(newMappings);
                return $mappings;
            });

            toast.success(tl("toast.success.title.load"), {
                description: tl("toast.success.load-mappings", data.name),
            });

            if (get(projectMode) !== "package" && !isToastDismissed("toast.info.mappings-project-mode")) {
                toast.info(tl("toast.info.title.mappings-project-mode"), {
                    description: tl("toast.info.mappings-project-mode"),
                    classes: {
                        actionButton: "!ml-2",
                    },
                    action: {
                        label: tl("toast.info.action.mappings-project-mode.switch"),
                        onClick: () => {
                            projectMode.set("package");
                        },
                    },
                    onDismiss: () => {
                        dismissToast("toast.info.mappings-project-mode");
                    },
                    duration: 30000, // 30 seconds
                });
            }
        } catch (e) {
            error(`failed to load mappings from ${data.name}`, e);
            toast.error(tl("toast.error.title.generic"), {
                description: tl("toast.error.load-mappings", data.name),
            });
        }
    },
    async loadRemoteMappings(url: string): Promise<void> {
        const result = await recordProgress("task.load", url, async (task) => {
            try {
                return await fetchProgress(url, remoteProgress(task, url));
            } catch (e) {
                error(`failed to load remote url ${url}`, e);
                toast.error(tl("toast.error.title.generic"), {
                    description: tl("toast.error.load-remote", url),
                });
            }

            return null;
        });

        if (result === null) {
            return;
        }

        await this.loadMappings(memoryData(url, result));
    },
    async exportMappings(format: MappingType, clipboard: boolean): Promise<void> {
        const mappingSet = get(mappings);
        try {
            const text = writeMappings(format, mappingSet);
            if (clipboard) {
                if (!navigator.clipboard) {
                    toast.error(tl("toast.error.title.generic"), {
                        description: tl("toast.error.clipboard.unsupported"),
                    });
                    return;
                }

                await navigator.clipboard.writeText(text);
            } else {
                const extension = getMappingsExtension(format);
                const fileName = `mappings-${timestampFile()}.${extension}`;
                await downloadBlob(fileName, new Blob([text], { type: "text/plain;charset=utf-8" }));
            }

            toast.success(tl("toast.success.title.export"), {
                description: tl("toast.success.export-mappings"),
            });
        } catch (e) {
            error("failed to export mappings", e);
            toast.error(tl("toast.error.title.generic"), {
                description: tl("toast.error.export-mappings"),
            });
        }
    },
    async addScript(data?: string | File, load?: boolean): Promise<void> {
        let url: string | undefined;
        let name: string | undefined;
        if (!data) {
            if (!navigator.clipboard) {
                toast.error(tl("toast.error.title.generic"), {
                    description: tl("toast.error.clipboard.unsupported"),
                });
                return;
            }

            try {
                const data = await navigator.clipboard.readText();

                url = `data:text/javascript;base64,${base64Encode(data)}`;
                name = "clipboard";
            } catch (e) {
                toast.error(tl("toast.error.title.generic"), {
                    description: tl("toast.error.clipboard.denied"),
                });
                return;
            }
        } else if (data instanceof File) {
            const dataContent = await data.text();
            url = `data:text/javascript;base64,${base64Encode(dataContent)}`;
            name = data.name;
        } else {
            url = data;
        }

        const proto = await record("task.script.import", truncate(url, 120), () => readScript(url, name));

        if (proto.state !== ScriptState.FAILED) {
            toast.success(tl("toast.success.title.import"), {
                description: tl("toast.success.import-script", displayName(proto)),
            });

            if (load) {
                await loadScript(proto);
            }
        }
    },
    loadScript,
    unloadScript,
    async reloadScript(proto: ProtoScript): Promise<void> {
        await record("task.script.reload", proto.id, () => reloadScript(proto));
    },
    async removeScript(proto: ProtoScript): Promise<void> {
        await removeScript(proto);
        toast.success(tl("toast.success.title.delete"), {
            description: tl("toast.success.delete-script", displayName(proto)),
        });
    },
} satisfies EventHandler;
