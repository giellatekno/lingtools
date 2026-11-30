<script lang="ts">
    import { page } from "$app/state";
    import { m } from "#lib/paraglide/messages.js";
</script>

<div class="flex justify-center">
    <div
        class="card preset-filled-surface-50-950 outline-error-500 mt-8 flex max-w-xl flex-col items-center gap-4 p-6 shadow-md outline-2"
    >
        <h3 class="card h3 text-error-500 px-2 py-1">
            {page.status}: {page.error?.message}
        </h3>
        {#if page.status === 404}
            <h5 class="h5">{m.notfound()}</h5>
        {/if}
    </div>
</div>
