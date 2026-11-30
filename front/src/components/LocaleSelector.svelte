<script lang="ts">
    import { Popover, Portal } from "@skeletonlabs/skeleton-svelte";
    import { CheckIcon, GlobeIcon } from "@lucide/svelte";
    import sme_flag from "#assets/flags/sme.svg";
    import nob_flag from "#assets/flags/nob.svg";
    import fin_flag from "#assets/flags/fin.svg";
    import eng_flag from "#assets/flags/eng.svg";
    import rus_flag from "#assets/flags/rus.svg";
    import { m } from "#lib/paraglide/messages.js";
    import { getLocale, locales, setLocale } from "#lib/paraglide/runtime.js";
    import { interface_language } from "@giellatekno/langnames";

    let cur_locale = $derived(getLocale());

    let flag_icons: Record<string, string> = {
        sme: sme_flag,
        nob: nob_flag,
        fin: fin_flag,
        eng: eng_flag,
        rus: rus_flag,
    };
</script>

<Popover>
    <Popover.Trigger
        class="btn btn-xl hover:preset-tonal hover:text-brand-contrast-light inline-flex items-center gap-1"
    >
        <GlobeIcon class="size-elem-xl" />
        <span class="text-sm font-semibold tracking-wide uppercase">
            {cur_locale}
        </span>
    </Popover.Trigger>
    <Portal>
        <Popover.Positioner>
            <Popover.Content
                class="card bg-surface-100-900 outline-surface-200-800 z-50 flex max-w-md flex-col gap-2 p-4 shadow-xl outline"
            >
                <Popover.Title>
                    <header class="text-xl font-bold">
                        {m.interfacelanguage()}
                    </header>
                </Popover.Title>
                <Popover.Description>
                    <ul class="flex w-full list-none flex-col gap-2">
                        {#each locales as iso}
                            {@const selected = iso == cur_locale}
                            <li>
                                <button
                                    class={`btn btn-xl hover:preset-tonal w-full justify-start ${selected ? "preset-outlined-brand" : ""}`}
                                    onclick={() => setLocale(iso)}
                                >
                                    <img
                                        src={flag_icons[iso]}
                                        alt={iso + " flag"}
                                        class="w-8"
                                    />
                                    {interface_language(iso, iso)}
                                    {#if selected}
                                        <CheckIcon class="size-elem-xl" />
                                    {/if}
                                </button>
                            </li>
                        {/each}
                    </ul>
                </Popover.Description>
                <Popover.Arrow
                    class="[--arrow-background:var(--color-surface-100-900)] [--arrow-size:--spacing(2)]"
                >
                    <Popover.ArrowTip />
                </Popover.Arrow>
            </Popover.Content>
        </Popover.Positioner>
    </Portal>
</Popover>
