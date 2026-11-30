<script lang="ts">
    import { ChevronDown, ChevronRight } from "@lucide/svelte";
    import { VList } from "virtua/svelte";
    import { Class, entryIcon, Interface } from "$lib/components/icons";
    import type { EventHandler } from "$lib/event";
    import { cn } from "$lib/components/utils";
    import { inheritanceGraph, type IGraphNode, IGraphNodeType, WalkDirection } from "$lib/workspace/analysis/graph";
    import { prettyInternalName, prettyJavaType, prettyMethodDesc } from "$lib/utils";
    import { SvelteSet } from "svelte/reactivity";
    import type { Member } from "@katana-project/asm";
    import { t } from "$lib/i18n";
    import { memberEntry } from "$lib/workspace";

    interface Props {
        open: boolean;
        name: string | null;
        member: string | null; // "<name> <descriptor>"
        handler: EventHandler;
    }

    let { open = $bindable(), name, member, handler }: Props = $props();
    let data = $derived(open && name ? ($inheritanceGraph[name] ?? null) : null);
    let isMethod = $derived(member?.includes(" (") && member?.includes(")"));

    let rows = $derived(
        data?.walk(WalkDirection.DOWN, (node, level) => {
            const classNode = node.entry?.node;
            if (member && classNode) {
                const memberData = (isMethod ? classNode.methods : classNode.fields).find(
                    (m) => `${m.name.string} ${m.type.string}` === member
                );
                if (memberData) {
                    return { node, level, member: memberData };
                }
            }

            return { node, level };
        }) ?? []
    );

    let collapsed = $state(new SvelteSet<number>());
    $effect(() => {
        // reset collapsed nodes when data changes
        data;
        collapsed = new SvelteSet();
    });

    let visibleRows = $derived.by(() => {
        const result: Array<{ node: IGraphNode; level: number; index: number; member?: Member }> = [];

        const stack: number[] = []; // stack of parent indices that are visible
        for (let i = 0; i < rows.length; i++) {
            const row = rows[i];

            // remove parents from stack that are at same or deeper level
            while (stack.length > 0 && rows[stack[stack.length - 1]].level >= row.level) {
                stack.pop();
            }

            // show if: root (no parents) OR parent is visible and not collapsed
            if (stack.length === 0 || !collapsed.has(stack[stack.length - 1])) {
                result.push({ ...row, index: i });
                stack.push(i);
            }
        }

        return result;
    });

    const toggleExpanded = (index: number) => {
        if (collapsed.has(index)) {
            collapsed.delete(index);
        } else {
            collapsed.add(index);
        }
    };
</script>

{#if data}
    <div class="flex h-full min-h-0 flex-1 flex-col">
        <VList data={visibleRows} class="h-full overflow-x-hidden p-2">
            {#snippet children({ node, level, index, member: rowMember })}
                {@const hasChildren = node.subClasses.length > 0 || node.implementations.length > 0}

                {@const Chevron = collapsed.has(index) ? ChevronRight : ChevronDown}
                {@const { icon: Icon, classes: iconClasses } = node.entry
                    ? entryIcon(node.entry)
                    : node.type === IGraphNodeType.INTERFACE
                      ? { icon: Interface }
                      : { icon: Class }}

                {@const actualEntry = member
                    ? rowMember && isMethod
                        ? memberEntry(node.entry!, rowMember)
                        : null
                    : node.entry}
                <div
                    role="button"
                    tabindex="-1"
                    ondblclick={() => {
                        if (actualEntry) {
                            handler.open(actualEntry);
                            open = false;
                        }
                    }}
                    class={cn(
                        "hover:bg-accent/50 focus:bg-accent flex w-full cursor-pointer items-center gap-1 rounded-sm px-1 py-0.5 text-left text-sm transition-colors",
                        actualEntry || "cursor-not-allowed"
                    )}
                    style="padding-left: {level * 16 + 4}px;"
                >
                    <button
                        onclick={(e) => {
                            e.stopPropagation();
                            if (hasChildren) {
                                toggleExpanded(index);
                            }
                        }}
                        class="flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center"
                    >
                        {#if hasChildren}
                            <Chevron class="text-muted-foreground h-3.5 w-3.5" />
                        {/if}
                    </button>

                    <span class="flex h-4 w-4 shrink-0 items-center justify-center">
                        <Icon class={cn("h-4 w-4", iconClasses)} />
                    </span>

                    <span
                        class={cn("text-foreground shrink-0 truncate font-medium", actualEntry || "text-destructive")}
                    >
                        {prettyInternalName(node.name, true)}
                    </span>
                    {#if member}
                        <span class="text-muted-foreground ml-1 truncate text-xs">
                            {#if rowMember}
                                {rowMember.name.string}{isMethod
                                    ? prettyMethodDesc(rowMember.type.string, true)
                                    : `: ${prettyJavaType(rowMember.type.string, true)}`}
                            {:else}
                                {$t("modal.hierarchy.no-impl")}
                            {/if}
                        </span>
                    {:else}
                        <span class="text-muted-foreground ml-1 truncate text-xs">
                            {prettyInternalName(node.name)}
                        </span>
                    {/if}
                </div>
            {/snippet}
        </VList>
    </div>
{/if}
