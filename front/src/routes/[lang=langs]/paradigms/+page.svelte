<script lang="ts">
    import type { PageData } from "./$types";
    import ParadigmWrapper from "#components/ParadigmWrapper.svelte";
    import ErrorBox from "#components/ErrorBox.svelte";
    import FormWrapper from "#components/FormWrapper.svelte";
    import ParadigmForm from "#components/ParadigmForm.svelte";
    import { hasParadigmSchema } from "#lib/paradigms/registry.ts";
    import { m } from "#lib/paraglide/messages.js";
    import { getLocale } from "#lib/paraglide/runtime.js";
    import { langname } from "@giellatekno/langnames";
    import { page } from "$app/state";
    import { Progress } from "@skeletonlabs/skeleton-svelte";

    interface Props {
        data: PageData;
    }
    let { data }: Props = $props();
    let { word } = $derived(data);

    let lang = $derived(page.params.lang || "");

    let format = $state("table");
</script>

<svelte:head>
    <title>
        {m.paradigms_title()} • {langname(lang, getLocale())} • {m.page_title()}
    </title>
</svelte:head>

<div class="flex flex-col items-center gap-4 lg:gap-8">
    <FormWrapper tool="paradigms">
        <ParadigmForm {word} bind:format has_tables={hasParadigmSchema(lang)} />
    </FormWrapper>

    {#if data.result}
        <ParadigmWrapper data={data.result} {format} search={word} />
    {:else if data.error}
        <ErrorBox error={data.error} />
    {:else if word}
        <div class="flex w-full justify-center">
            <Progress value={null} class="w-fit items-center">
                <Progress.Circle class="[--size:--spacing(12)]">
                    <Progress.CircleTrack />
                    <Progress.CircleRange />
                </Progress.Circle>
            </Progress>
        </div>
    {/if}
</div>
