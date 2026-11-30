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
    <Menu.Trigger class="btn btn-xl hover:preset-tonal hover:text-brand-contrast-light">
        {title()}
        <ChevronDown class="size-elem-xl" />
    </Menu.Trigger>
    <Portal>
        <Menu.Positioner>
            <Menu.Content class="z-50 min-w-48">
                {#each items as { title, href } (href)}
                    <Menu.Item value={href} class="btn btn-xl w-full justify-start">
                        <Menu.ItemText>
                            {title()}
                        </Menu.ItemText>
                    </Menu.Item>
                {/each}
            </Menu.Content>
        </Menu.Positioner>
    </Portal>
</Menu>
