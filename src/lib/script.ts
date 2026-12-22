import type { Icon } from "$lib/components/icons";
import {
    add as addDisasm,
    all as disasms,
    type Disassembler,
    find as findDisasm,
    remove as removeDisasm,
} from "$lib/disasm";
import { createSource as createClassSource, createResources } from "$lib/disasm/source";
import { add as addTl, remove as removeTl, tl, type TranslationKey } from "$lib/i18n";
import type { Language } from "$lib/lang";
import { error, warn } from "$lib/log";
import { workers } from "$lib/reader";
import type { MappingType } from "$lib/reader/mappings";
import { actions } from "$lib/shortcut";
import { analysisJdkVersion, locale, scriptingScripts } from "$lib/state";
import {
    current as currentTab,
    dynamicTabDefs,
    find as findTab,
    open as openTab,
    openUnscoped as openUnscopedTab,
    refresh as refreshTab,
    type Tab,
    tabDefs,
    tabs,
} from "$lib/tab";
import { base64Encode, cancellable, cyrb53 } from "$lib/utils";
import {
    type ClassEntry,
    clear as clearWs,
    entries,
    type Entry,
    EntryType,
    load as loadEntry,
    remove as removeEntry,
} from "$lib/workspace";
import { AnalysisState, analyze } from "$lib/workspace/analysis";
import {
    type Characteristic,
    type CharacteristicGroup,
    type CharacteristicProvider,
    characteristics,
    groups,
    providers,
} from "$lib/workspace/analysis/characteristics";
import { mappings } from "$lib/workspace/analysis/mapping";
import { mappingSet } from "$lib/workspace/analysis/mapping/data";
import { CompressionMethod } from "$lib/workspace/archive";
import { type ArchiveEntryData, DataType, memoryData, type MemoryData, unwrapTransforms } from "$lib/workspace/data";
import { isVersionSupported } from "$lib/workspace/jdk";
import { write as writeMappings } from "$lib/writer/mappings";
import type {
    AnalysisContext,
    ArchiveEntryMetadata,
    CharacteristicsContext,
    DisassemblerContext,
    EditorContext,
    EntryMetadata,
    Event,
    EventListener,
    EventMap,
    EventType,
    I18NContext,
    MappingContext,
    NavigationContext,
    NotificationContext,
    NotificationOptions,
    Script,
    Characteristic as ScriptCharacteristic,
    CharacteristicGroup as ScriptCharacteristicGroup,
    CharacteristicProvider as ScriptCharacteristicProvider,
    ScriptContext,
    Disassembler as ScriptDisassembler,
    Entry as ScriptEntry,
    Icon as ScriptIcon,
    MappingType as ScriptMappingType,
    Tab as ScriptTab,
    ShortcutDeclaration,
    TabDeclaration,
    WorkspaceContext,
} from "@run-slicer/script";
import { toast } from "svelte-sonner";
import { get, writable } from "svelte/store";

export const enum ScriptState {
    UNLOADED,
    LOADED,
    FAILED,
}

export interface ProtoScript {
    url: string;
    name: string;
    id: string;
    state: ScriptState;
    script: Script | null;
    context: ScriptContext | null;
}

const deriveScriptName = (url: string, name?: string): string => {
    if (name) return name;
    if (url.startsWith("data:")) return `script-${cyrb53(url).toString(16).slice(0, 8)}`;
    try {
        const u = new URL(url);
        return u.pathname.substring(u.pathname.lastIndexOf("/") + 1) || url;
    } catch {
        return url;
    }
};

export const displayName = (proto: ProtoScript): string => {
    return proto.script?.name ?? proto.name;
};

export const scripts = writable<ProtoScript[]>([]);

export const wrapMetadata = (e: Entry): EntryMetadata => {
    const unwrappedData = unwrapTransforms(e.data);
    switch (unwrappedData.type) {
        case DataType.ARCHIVE: {
            const archiveEntry = (unwrappedData as ArchiveEntryData).entry;

            return {
                type: "archive_entry",
                size: archiveEntry.compressedSize,
                lastModified: archiveEntry.lastModified,
                uncompressedSize: archiveEntry.size,
                compressionMethod: archiveEntry.compressionMethod === CompressionMethod.DEFLATE ? 8 : 0,
                compressionMethodType: archiveEntry.compressionMethod,
                crc32: archiveEntry.crc32 ?? 0,
            } as ArchiveEntryMetadata;
        }
    }

    return { type: "unknown", size: unwrappedData.size, lastModified: unwrappedData.lastModified };
};

export const wrapEntry = (e: Entry): ScriptEntry => {
    return {
        _entry: e,
        get type() {
            return e.type;
        },
        name: e.name,
        meta: wrapMetadata(e),
        node: e.type === EntryType.CLASS || e.type === EntryType.MEMBER ? (e as ClassEntry).node : undefined, // from ScriptClassEntry
        cts: e.type === EntryType.CLASS || e.type === EntryType.MEMBER ? (e as ClassEntry).characteristics : undefined, // from ScriptClassEntry
        bytes(): Promise<Uint8Array> {
            return unwrapTransforms(e.data).bytes();
        },
        blob(): Promise<Blob> {
            return unwrapTransforms(e.data).blob();
        },
    } as ScriptEntry;
};

const unwrapEntry = (e: ScriptEntry): Entry => {
    const entry = (e as any)._entry;
    if (entry) {
        return entry;
    }

    throw new Error("Could not unwrap script entry");
};

const wrapTab = (t: Tab): ScriptTab => {
    return {
        type: t.type,
        id: t.id,
        label: tl(t.name || `tab.${t.type}`),
        get position() {
            return t.position;
        },
        get active() {
            return Boolean(t.active);
        },
        entry: t.entry ? wrapEntry(t.entry) : null,
    };
};

const wrapDisasm = (disasm: Disassembler): ScriptDisassembler => {
    return {
        _disasm: disasm,
        id: disasm.id,
        label: disasm.name,
        version: disasm.version,
        language: disasm.language(),
        get options() {
            return disasm.options;
        },
        set options(options) {
            disasm.options = options;
        },

        async class(name, source): Promise<string> {
            const data = await source(name);
            if (!data) {
                return "";
            }

            // create simulated entry
            let entry: Entry = {
                type: EntryType.FILE,
                name: "",
                shortName: "",
                data: {
                    type: DataType.MEMORY,
                    name: "",
                    data,
                } as MemoryData,
                state: AnalysisState.NONE,
            };

            await analyze(entry, AnalysisState.FULL);
            if (entry.type !== EntryType.CLASS) {
                warn(`script tried to disassemble non-class (disassembler id: ${disasm.id})`);
                return "";
            }

            return disasm.class(entry as ClassEntry);
        },
        method: disasm.method
            ? async (name, signature, source) => {
                  const data = await source(name);
                  if (!data) {
                      return "";
                  }

                  // create simulated entry
                  let entry: Entry = {
                      type: EntryType.FILE,
                      name: "",
                      shortName: "",
                      data: {
                          type: DataType.MEMORY,
                          name: "",
                          data,
                      } as MemoryData,
                      state: AnalysisState.NONE,
                  };

                  await analyze(entry, AnalysisState.FULL);
                  if (entry.type !== EntryType.CLASS) {
                      warn(`script tried to disassemble non-class (disassembler id: ${disasm.id})`);
                      return "";
                  }

                  const classEntry = entry as ClassEntry;
                  const method = classEntry.node.methods.find((m) => {
                      return m.name.string + m.type.string === signature;
                  });
                  if (!method) {
                      return "";
                  }

                  return disasm.method!(classEntry, method);
              }
            : undefined,
    } as ScriptDisassembler;
};

const unwrapDisasm = (disasm: ScriptDisassembler): Disassembler => {
    const wrapped = (disasm as any)._disasm;
    if (wrapped) {
        return wrapped;
    }

    return {
        id: disasm.id,
        name: disasm.label,
        version: disasm.version,
        language(): Language {
            return disasm.language as Language;
        },
        get options() {
            return disasm.options ?? {};
        },
        set options(options) {
            disasm.options = options;
        },

        class(entry) {
            return cancellable(async () => {
                const { node, data } = entry;

                const buf = await data.bytes();
                const name = node.thisClass.nameEntry!.string;

                const needJdk = isVersionSupported(get(analysisJdkVersion));
                return disasm.class(name, createClassSource(name, buf, needJdk), createResources(needJdk));
            });
        },
        method: disasm.method
            ? (entry, method) => {
                  return cancellable(async () => {
                      const { node, data } = entry;

                      const buf = await data.bytes();
                      const name = node.thisClass.nameEntry!.string;
                      const signature = method.name.string + method.type.string;

                      const needJdk = isVersionSupported(get(analysisJdkVersion));
                      return disasm.method!(
                          name,
                          signature,
                          createClassSource(name, buf, needJdk),
                          createResources(needJdk)
                      );
                  });
              }
            : undefined,
    };
};

const createEditorCtx = (context: ScriptContext): EditorContext => {
    return {
        register(decl: TabDeclaration): void {
            if (!decl.id || !decl.place || !decl.render) {
                throw new Error("Missing required properties");
            }

            dynamicTabDefs.update(($scriptTabDefs) => {
                $scriptTabDefs.set(decl.id, { context, decl });
                return $scriptTabDefs;
            });
        },
        unregister(id: string): void {
            dynamicTabDefs.update(($scriptTabDefs) => {
                $scriptTabDefs.delete(id);
                return $scriptTabDefs;
            });
        },
        tabs(): ScriptTab[] {
            return Array.from(get(tabs).values()).map(wrapTab);
        },
        find(id: string): ScriptTab | null {
            const tab = findTab(id);
            return tab ? wrapTab(tab) : null;
        },
        current(): ScriptTab | null {
            const tab = get(currentTab);
            return tab ? wrapTab(tab) : null;
        },
        async refresh(id: string, hard: boolean = false) {
            const tab = findTab(id);
            if (tab) {
                await refreshTab(tab, hard);
            }
        },
        async add(type: string, entry?: ScriptEntry): Promise<ScriptTab> {
            const e = entry ? unwrapEntry(entry) : null;
            if (e) {
                return wrapTab(await openTab(e, type));
            }

            const def = get(tabDefs).find((d) => d.type === type);
            if (def) {
                return wrapTab(await openUnscopedTab(def));
            }

            throw new Error("Invalid tab type");
        },
        remove(id: string) {
            removeEntry(id);
        },
        clear() {
            clearWs();
        },
    };
};

const navigationCtx: NavigationContext = {
    shortcuts(): ShortcutDeclaration[] {
        return get(actions).map((action) => ({
            id: action.type,
            label: action.label,
            binding: action.binding,
            run: action.run,
        }));
    },
    registerShortcut(declaration: ShortcutDeclaration): void {
        if (!declaration.id || !declaration.run) {
            throw new Error("Missing required properties");
        }

        if (get(actions).some((action) => action.type === declaration.id)) {
            throw new Error(`Shortcut already registered: ${declaration.id}`);
        }

        actions.update((actions) => [
            ...actions,
            {
                type: declaration.id,
                label: declaration.label ?? declaration.id,
                binding: declaration.binding,
                run: declaration.run,
            },
        ]);
    },
    unregisterShortcut(id: string): void {
        actions.update((actions) => actions.filter((action) => action.type !== id));
    },
};

const disasmCtx: DisassemblerContext = {
    all(): ScriptDisassembler[] {
        return Array.from(get(disasms).values()).map(wrapDisasm);
    },
    find(id: string): ScriptDisassembler | null {
        const disasm = findDisasm(id);
        return disasm ? wrapDisasm(disasm) : null;
    },
    add(disasm: ScriptDisassembler) {
        if (!disasm.id || !disasm.class) {
            throw new Error("Missing required properties");
        }

        addDisasm(unwrapDisasm(disasm));
    },
    remove(id: string) {
        removeDisasm(id);
    },
};

const workspaceCtx: WorkspaceContext = {
    entries(): ScriptEntry[] {
        return Array.from(get(entries).values()).map(wrapEntry);
    },
    find(name: string): ScriptEntry | null {
        const entry = get(entries).get(name);
        return entry ? wrapEntry(entry) : null;
    },
    async add(name: string, data: Uint8Array | Blob): Promise<ScriptEntry> {
        const results = await loadEntry(memoryData(name, data));

        return wrapEntry(results.pop()!.entry);
    },
    remove(id: string) {
        removeEntry(id);
    },
    clear() {
        clearWs();
    },
};

const mappingCtx: MappingContext = {
    clear(): void {
        if (this.size() === 0) {
            return; // no-op
        }

        mappings.set(mappingSet());
    },
    export(format: ScriptMappingType): string {
        return writeMappings(format as MappingType, get(mappings));
    },
    async load(data: string, src?: string, dst?: string): Promise<void> {
        const newMappings = await workers.instance().task((w) => w.mappings(data, src, dst));
        mappings.update(($mappings) => {
            $mappings.merge(newMappings);
            return $mappings;
        });
    },
    size(): number {
        return get(mappings).size();
    },
};

const wrapIcon = (icon: Icon | ScriptIcon): ScriptIcon => {
    // don't handle built-in icons I guess
    return "type" in icon && "value" in icon ? (icon as ScriptIcon) : { type: "html", value: "✨" };
};

const wrapProvider = (id: string, provider: CharacteristicProvider): ScriptCharacteristicProvider =>
    ({
        _provider: provider,
        id,
        async match(entry) {
            const unwrapped = unwrapEntry(entry);
            if (unwrapped.type !== EntryType.CLASS) {
                throw new Error("Characteristic providers can only be used on class entries");
            }

            return provider.match(unwrapped as ClassEntry);
        },
    }) as ScriptCharacteristicProvider;

const unwrapProvider = (provider: ScriptCharacteristicProvider): CharacteristicProvider => {
    if ((provider as any)._provider) {
        return (provider as any)._provider;
    }

    return {
        async match(entry) {
            return provider.match(wrapEntry(entry));
        },
    };
};

const wrapCharacteristic = (c: Characteristic): ScriptCharacteristic =>
    ({
        _characteristic: c,
        id: c.type,
        label: c.label,
        description: c.description,
        group: c.group,
        icon: c.icon ? wrapIcon(c.icon) : undefined,
    }) as ScriptCharacteristic;

const unwrapCharacteristic = (ct: ScriptCharacteristic): Characteristic => {
    if ((ct as any)._characteristic) {
        return (ct as any)._characteristic;
    }

    return {
        type: ct.id,
        label: ct.label,
        description: ct.description,
        group: ct.group,
        icon: ct.icon,
    };
};

const wrapCtGroup = (cg: CharacteristicGroup): ScriptCharacteristicGroup =>
    ({
        _group: cg,
        id: cg.type,
        label: cg.label,
        description: cg.description,
    }) as ScriptCharacteristicGroup;

const unwrapCtGroup = (cg: ScriptCharacteristicGroup): CharacteristicGroup => {
    if ((cg as any)._group) {
        return (cg as any)._group;
    }

    return {
        type: cg.id,
        label: cg.label,
        description: cg.description,
    };
};

const characteristicsCtx: CharacteristicsContext = {
    cts(): ScriptCharacteristic[] {
        return Array.from(get(characteristics).values()).map(wrapCharacteristic);
    },
    register(ct: ScriptCharacteristic): void {
        if (get(characteristics).some((c) => c.type === ct.id)) {
            throw new Error(`Characteristic already registered: ${ct.id}`);
        }

        characteristics.update(($characteristics) => {
            $characteristics.push(unwrapCharacteristic(ct));
            return $characteristics;
        });
    },
    unregister(id: string): void {
        characteristics.update(($characteristics) => {
            return $characteristics.filter((c) => c.type !== id);
        });
    },
    groups(): ScriptCharacteristicGroup[] {
        return Array.from(get(groups).values()).map(wrapCtGroup);
    },
    registerGroup(group: ScriptCharacteristicGroup) {
        if (get(groups).some((g) => g.type === group.id)) {
            throw new Error(`Characteristic group already registered: ${group.id}`);
        }

        groups.update(($groups) => {
            $groups.push(unwrapCtGroup(group));
            return $groups;
        });
    },
    unregisterGroup(id: string) {
        groups.update(($groups) => {
            return $groups.filter((g) => g.type !== id);
        });
    },
    providers(): ScriptCharacteristicProvider[] {
        return Array.from(get(providers).entries()).map(([id, provider]) => wrapProvider(id, provider));
    },
    registerProvider(provider: ScriptCharacteristicProvider): void {
        if (get(providers).has(provider.id)) {
            throw new Error(`Provider already registered: ${provider.id}`);
        }

        providers.update(($providers) => {
            $providers.set(provider.id, unwrapProvider(provider));
            return $providers;
        });
    },
    unregisterProvider(id: string): void {
        providers.update(($providers) => {
            $providers.delete(id);
            return $providers;
        });
    },
};

const analysisCtx: AnalysisContext = {
    mapping: mappingCtx,
    ct: characteristicsCtx,
};

const i18nCtx: I18NContext = {
    get locale(): string {
        return get(locale);
    },
    add(locale: string, key: TranslationKey, value: string): void {
        addTl(locale, key, value);
    },
    remove(locale: string, key: TranslationKey): void {
        removeTl(locale, key);
    },
    t(key: TranslationKey, ...args: any[]): string {
        return tl(key, ...args);
    },
};

const notificationCtx: NotificationContext = {
    info(message: string, options?: NotificationOptions): string | number {
        return toast.info(tl(message, ...(options?.msgArgs ?? [])), {
            id: options?.id,
            duration: options?.duration,
            description: options?.description
                ? tl(options.description, ...(options?.descriptionArgs ?? []))
                : undefined,
        });
    },
    success(message: string, options?: NotificationOptions): string | number {
        return toast.success(tl(message, ...(options?.msgArgs ?? [])), {
            id: options?.id,
            duration: options?.duration,
            description: options?.description
                ? tl(options.description, ...(options?.descriptionArgs ?? []))
                : undefined,
        });
    },
    warning(message: string, options?: NotificationOptions): string | number {
        return toast.warning(tl(message, ...(options?.msgArgs ?? [])), {
            id: options?.id,
            duration: options?.duration,
            description: options?.description
                ? tl(options.description, ...(options?.descriptionArgs ?? []))
                : undefined,
        });
    },
    error(message: string, options?: NotificationOptions): string | number {
        return toast.error(tl(message, ...(options?.msgArgs ?? [])), {
            id: options?.id,
            duration: options?.duration,
            description: options?.description
                ? tl(options.description, ...(options?.descriptionArgs ?? []))
                : undefined,
        });
    },
    loading(message: string, options?: NotificationOptions): string | number {
        return toast.loading(tl(message, ...(options?.msgArgs ?? [])), {
            id: options?.id,
            duration: options?.duration,
            description: options?.description
                ? tl(options.description, ...(options?.descriptionArgs ?? []))
                : undefined,
        });
    },
    dismiss(id?: string | number): void {
        toast.dismiss(id);
    },
};

const createContext = (script: Script, parent: ScriptContext | null): ScriptContext => {
    const scriptListeners = new Map<EventType, EventListener<any>[]>();
    const context: Partial<ScriptContext> = {
        script,
        parent,
        navigation: navigationCtx,
        disasm: disasmCtx,
        workspace: workspaceCtx,
        mapping: mappingCtx,
        i18n: i18nCtx,
        notification: notificationCtx,
        analysis: analysisCtx,
        addEventListener<K extends EventType>(type: K, listener: EventListener<EventMap[K]>) {
            let listeners = scriptListeners.get(type);
            if (!listeners) {
                listeners = [];
                scriptListeners.set(type, listeners);
            }

            listeners.push(listener);
        },
        removeEventListener<K extends EventType>(type: K, listener: EventListener<EventMap[K]>) {
            const listeners = scriptListeners.get(type);
            if (!listeners) {
                return; // no listeners for type
            }

            if (listeners.length > 1) {
                scriptListeners.set(
                    type,
                    listeners.filter((l) => l !== listener)
                );
            } else {
                scriptListeners.delete(type);
            }
        },
        async dispatchEvent<E extends Event>(event: E): Promise<E> {
            const listeners = scriptListeners.get(event.type);
            if (listeners) {
                for (const listener of listeners) {
                    await listener(event, this as ScriptContext);
                }
            }

            // no parent? we must be the root, propagate to scripts
            if (!this.parent) {
                for (const protoScript of get(scripts)) {
                    await protoScript.context?.dispatchEvent(event);
                }
            }
            return event;
        },
    };
    // @ts-ignore
    context.editor = createEditorCtx(context as ScriptContext);

    return context as ScriptContext;
};

export const rootContext = createContext(
    {
        name: "slicer scripting engine",
        load(_context: ScriptContext): void {},
        unload(_context: ScriptContext): void {},
    },
    null // parent
);

locale.subscribe(($locale) => {
    rootContext.dispatchEvent({ type: "locale_change", locale: $locale });
});

const importScript = async (url: string): Promise<Script> => {
    let script: Script;
    try {
        script = (await import(/* @vite-ignore */ url)).default as Script;
    } catch (e) {
        if (e instanceof TypeError) {
            // MIME type mismatch? try fetching as text and evaluating
            const res = await fetch(url);
            if (!res.ok) {
                throw new Error(`Failed to fetch script: ${res.status} ${res.statusText}`);
            }

            const dataUrl = `data:text/javascript;base64,${base64Encode(await res.text())}`;
            script = (await import(/* @vite-ignore */ dataUrl)).default as Script;
        } else {
            throw e;
        }
    }

    if (!script?.load || !script?.unload) {
        throw new Error("Invalid script, missing required properties");
    }
    return script;
};

const read0 = async (url: string, name?: string): Promise<ProtoScript> => {
    const id = cyrb53(url).toString(16);
    const displayName = deriveScriptName(url, name);
    try {
        const script = await importScript(url);
        return { url, name: displayName, id, state: ScriptState.UNLOADED, script, context: null };
    } catch (e) {
        error("failed to read script", e);

        toast.error(tl("toast.error.title.script.generic"), {
            description: tl("toast.error.script.read", displayName),
        });
    }

    return { url, name: displayName, id, state: ScriptState.FAILED, script: null, context: null };
};

export const read = async (url: string, name?: string): Promise<ProtoScript> => {
    let script = await read0(url, name);
    scripts.update(($scripts) => {
        const existing = $scripts.find((s) => s.id === script.id);
        if (existing) {
            // already have this script, use existing reference instead of new one
            script = existing;
            return $scripts;
        }

        $scripts.push(script);
        return $scripts;
    });

    return script;
};

export const load = async (def: ProtoScript): Promise<void> => {
    if (def.state !== ScriptState.UNLOADED) {
        return; // no-op
    }

    try {
        def.context = createContext(def.script!, rootContext);
        await def.script!.load(def.context!);

        def.state = ScriptState.LOADED;
    } catch (e) {
        error("failed to load script", e);
        def.state = ScriptState.FAILED;

        toast.error(tl("toast.error.title.script.generic"), {
            description: tl("toast.error.script.load", def.name),
        });
    }

    scripts.update(($scripts) => $scripts); // forcefully synchronize store
};

export const unload = async (def: ProtoScript): Promise<void> => {
    if (def.state !== ScriptState.LOADED) {
        return; // no-op
    }

    try {
        const context = def.context!;
        def.context = null; // prevent any events from being handled from this point on

        await def.script!.unload(context);

        def.state = ScriptState.UNLOADED;
    } catch (e) {
        error("failed to unload script", e);
        def.state = ScriptState.FAILED;

        toast.error(tl("toast.error.title.script.generic"), {
            description: tl("toast.error.script.unload", def.name),
        });
    }

    scripts.update(($scripts) => $scripts); // forcefully synchronize store
};

export const remove = async (def: ProtoScript): Promise<void> => {
    await unload(def);
    scripts.update(($scripts) => $scripts.filter((s) => s.id !== def.id));
};

export const reload = async (def: ProtoScript): Promise<void> => {
    const loaded = def.state === ScriptState.LOADED;
    if (loaded) {
        await unload(def);
    }

    try {
        const url = def.url.startsWith("data:")
            ? def.url
            : (() => {
                  const u = new URL(def.url, window.location.href);
                  u.searchParams.set("t", Date.now().toString());
                  return u.toString();
              })();

        def.script = await importScript(url);
        def.state = ScriptState.UNLOADED;
        if (loaded) {
            await load(def);
        }

        toast.success(tl("toast.success.title.reload"), {
            description: tl("toast.success.reload-script", displayName(def)),
        });
    } catch (e) {
        error("failed to reload script", e);
        def.state = ScriptState.FAILED;

        toast.error(tl("toast.error.title.script.generic"), {
            description: tl("toast.error.script.load", def.name),
        });
    }

    scripts.update(($scripts) => $scripts);
};

// script loading

Promise.all(
    get(scriptingScripts).map(async (s) => {
        const script = await read(s.url, s.name);
        if (s.load) {
            await load(script);
        }

        return script;
    })
).then(() => {
    // start synchronizing stores only after all scripts have tried to load
    scripts.subscribe(($scripts) => {
        scriptingScripts.update(() => {
            return $scripts.map((s) => ({ url: s.url, name: s.name, load: s.state === ScriptState.LOADED }));
        });
    });
});
