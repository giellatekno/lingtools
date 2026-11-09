<script lang="ts">
    import type { PageData } from "./$types";
    import { copy_text, POS_TAGS } from "#lib/utils.ts";
    import Table from "#components/Table.svelte";
    import ErrorBox from "#components/ErrorBox.svelte";
    import FormWrapper from "#components/FormWrapper.svelte";
    import TextForm from "#components/TextForm.svelte";
    import { m } from "#lib/paraglide/messages.js";
    import { page } from "$app/state";
    import { getLocale } from "#lib/paraglide/runtime.js";
    import { langname } from "@giellatekno/langnames";
    import { createToaster, Toast } from "@skeletonlabs/skeleton-svelte";
    import { CopyCheckIcon } from "@lucide/svelte";

    interface Props {
        data: PageData;
    }

    let { data }: Props = $props();

    let lang = $derived(page.params.lang || "");

    let value = $derived(data.q || "");

    function color_tags(analysis: string) {
        const tags = analysis.split("+");
        const results: string[] = [];
        for (const [i, tag] of tags.entries()) {
            if (POS_TAGS.includes(tag)) {
                results.push(`<span class='font-bold'>${tag}</span>`);
            } else if (tags[i + 1] && POS_TAGS.includes(tags[i + 1])) {
                results.push(`<span class='text-red-800'>${tag}</span>`);
            } else {
                results.push(tag);
            }
        }
        return results.join("<span class='text-gray-500'>+</span>");
    }

    const toaster = createToaster({ duration: 2000, overlap: true });

    function onTextClick(text: string) {
        copy_text(text);
        toaster.info({});
    }
</script>

<svelte:head>
    <title>
        {m.analyze_title()} • {langname(lang, getLocale())} • {m.page_title()}
    </title>
</svelte:head>

<div class="flex flex-col items-center gap-4 lg:gap-8">
    <FormWrapper tool="analyze">
        <TextForm bind:value />
    </FormWrapper>

    <div class="mt-6 flex flex-col gap-2">
        {#if data.error}
            <ErrorBox error={data.error} />
        {:else if data.result}
            <div class="flex max-w-dvw flex-col p-2">
                <Table>
                    <thead>
                        <tr>
                            <th>{m.wordform()}</th>
                            <th>{m.analysis()}</th>
                        </tr>
                    </thead>
                    {#each data.result.results as { wordform, analyses }, i}
                        <tbody>
                            {#each analyses as analysis, j}
                                {@const html_tags = color_tags(analysis)}
                                <tr
                                    class:separator={j === analyses.length - 1 &&
                                        i !== data.result.results.length - 1}
                                >
                                    <td>
                                        <span class="text-green-700">
                                            {wordform}
                                        </span>
                                    </td>
                                    <td>
                                        <button
                                            type="button"
                                            class="text-nowrap"
                                            onclick={() => onTextClick(analysis)}
                                        >
                                            {@html html_tags}
                                        </button>
                                    </td>
                                </tr>
                            {/each}
                        </tbody>
                    {/each}
                </Table>
            </div>
        {/if}
    </div>
</div>

<Toast.Group {toaster}>
    {#snippet children(toast)}
        <Toast {toast}>
            <Toast.Message>
                <CopyCheckIcon />
                Analysis copied
            </Toast.Message>
            <Toast.CloseTrigger />
        </Toast>
    {/snippet}
</Toast.Group>
