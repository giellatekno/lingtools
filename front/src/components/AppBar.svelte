<script lang="ts">
    import { AppBar } from "@skeletonlabs/skeleton-svelte";
    import SelectLocale from "./SelectLocale.svelte";
    import { resolve } from "$app/paths";
    import { page } from "$app/state";
    import { InfoIcon } from "@lucide/svelte";
    import MobileSideBar from "./MobileSideBar.svelte";
    import { m } from "#lib/paraglide/messages.js";
    import { tools_for } from "#lib/langs.ts";
    import AppBarMenu from "./AppBarMenu.svelte";
    import GTLogo from "./GTLogo.svelte";

    let lang = $derived(page.params.lang || "");

    const tool_titles = {
        analyze: m.analyze_title,
        dependency: m.dependency_title,
        disambiguate: m.disambiguate_title,
        generate: m.generate_title,
        hyphenate: m.hyphenate_title,
        numbers: m.numbers_title,
        paradigms: m.paradigms_title,
        transcribe: m.transcribe_title,
    };

    const lang_tools = $derived(
        lang
            ? (tools_for[lang] ?? []).map((tool) => ({
                  title: tool_titles[tool],
                  href: resolve(`/[lang=langs]/${tool}`, { lang }),
              }))
            : [],
    );

    const other_tools = [
        { title: m.unknownlemmas_title, href: resolve("/unknown-lemmas") },
        { title: m.lemmacount_title, href: resolve("/lemmacount") },
    ];
</script>

<AppBar
    class="bg-primary-600 text-primary-contrast-950-50 border-surface-950-50 sticky top-0 z-50 "
>
    <AppBar.Toolbar
        class="mx-auto w-full grid-cols-[1fr_auto_1fr] lg:grid-cols-[auto_auto]"
    >
        <AppBar.Lead class="lg:hidden">
            <MobileSideBar />
        </AppBar.Lead>
        <AppBar.Headline class="hidden flex-row items-center gap-1 lg:flex">
            <a
                href={resolve("/")}
                class="mr-4 flex flex-row text-xl font-bold lg:text-3xl"
            >
                <GTLogo class="h-10" />
                {m.page_title()}
            </a>

            <a
                href={resolve("/")}
                class="btn hover:preset-tonal hover:text-surface-50 flex items-center gap-2"
            >
                {m.languages()}
            </a>

            {#if lang}
                <AppBarMenu title={m.languagetools} items={lang_tools} />
            {/if}

            <AppBarMenu title={m.other_tools} items={other_tools} />
        </AppBar.Headline>

        <AppBar.Trail class="hidden h-full flex-row items-center gap-1 lg:flex">
            <a
                class="btn hover:preset-tonal hover:text-surface-50"
                href={resolve("about")}
            >
                <InfoIcon class="size-5" />
                {m.about()}
            </a>

            <SelectLocale />
        </AppBar.Trail>
    </AppBar.Toolbar>
</AppBar>
