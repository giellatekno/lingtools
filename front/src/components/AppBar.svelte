<script lang="ts">
    import { AppBar } from "@skeletonlabs/skeleton-svelte";
    import { resolve } from "$app/paths";
    import { page } from "$app/state";
    import { InfoIcon } from "@lucide/svelte";
    import MobileSideBar from "./MobileSideBar.svelte";
    import { m } from "#lib/paraglide/messages.js";
    import { tools_for } from "#lib/langs.ts";
    import AppBarMenu from "./AppBarMenu.svelte";
    import GTLogo from "./GTLogo.svelte";
    import LocaleSelector from "./LocaleSelector.svelte";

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

<AppBar class="preset-filled-brand sticky top-0 z-50">
    <AppBar.Toolbar
        class="mx-auto w-full grid-cols-[1fr_auto_1fr] lg:grid-cols-[auto_auto]"
    >
        <AppBar.Lead class="lg:hidden">
            <MobileSideBar />
        </AppBar.Lead>
        <AppBar.Headline class="hidden flex-row items-center gap-4 lg:flex">
            <a href={resolve("/")} class="h4 lg:h2 flex flex-row text-center">
                <GTLogo class="h-9.5" />
                {m.page_title()}
            </a>

            <a
                href={resolve("/")}
                class="btn btn-xl hover:preset-tonal hover:text-brand-contrast-light"
            >
                {m.languages()}
            </a>

            {#if lang}
                <AppBarMenu title={m.languagetools} items={lang_tools} />
            {/if}

            <AppBarMenu title={m.other_tools} items={other_tools} />
        </AppBar.Headline>

        <AppBar.Trail class="hidden h-full flex-row items-center lg:flex">
            <a
                href={resolve("about")}
                class="btn btn-xl hover:preset-tonal hover:text-brand-contrast-light"
            >
                <InfoIcon class="size-elem-xl" />
                {m.about()}
            </a>

            <LocaleSelector />
        </AppBar.Trail>
    </AppBar.Toolbar>
</AppBar>
