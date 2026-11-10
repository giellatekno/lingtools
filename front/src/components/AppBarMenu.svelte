<script lang="ts">
    import { goto } from "$app/navigation";
    import type { MessageFunction } from "@inlang/paraglide-js";
    import { ChevronDown } from "@lucide/svelte";
    import { Menu, Portal } from "@skeletonlabs/skeleton-svelte";

    interface Props {
        title: MessageFunction;
        items: {
            title: MessageFunction;
            href: string;
        }[];
    }
    let { title, items }: Props = $props();
</script>

<Menu onSelect={(e) => goto(e.value, { refreshAll: true })}>
    <Menu.Trigger class="btn hover:preset-tonal hover:text-surface-50 text-xl">
        {title()}
        <ChevronDown class="size-5" />
    </Menu.Trigger>
    <Portal>
        <Menu.Positioner>
            <Menu.Content
                class="card preset-filled-surface-50-950 z-50 min-w-48 p-2 shadow-xl"
            >
                {#each items as { title, href } (href)}
                    <Menu.Item value={href} class="btn w-full justify-start text-xl">
                        <Menu.ItemText>
                            {title()}
                        </Menu.ItemText>
                    </Menu.Item>
                {/each}
            </Menu.Content>
        </Menu.Positioner>
    </Portal>
</Menu>
