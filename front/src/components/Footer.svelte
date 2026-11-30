<script lang="ts">
    import GTLogoTextUnder from "./GTLogoTextUnder.svelte";
    import uit_logo_sme from "#assets/uit_logo/uit_logo_b_sme.png";
    import { m } from "#lib/paraglide/messages.js";
</script>

<footer
    class="preset-filled-surface-300-700 flex w-full items-center justify-center px-6 py-3"
>
    <div class="flex flex-col items-center lg:flex-row lg:gap-6">
        <div class="flex items-center">
            <a href="https://giellatekno.uit.no" aria-label="Giellatekno">
                <GTLogoTextUnder class="h-8 lg:h-10" />
            </a>
            <a href="https://uit.no" class="lg:hidden" aria-label="UiT">
                <enhanced:img class="h-12" src={uit_logo_sme} alt="UiT logo" />
            </a>
        </div>
        <div class="flex max-w-lg text-center">
            {m.madeby()}
        </div>
        <a href="https://uit.no" class="hidden lg:block" aria-label="UiT">
            <enhanced:img class="h-16" src={uit_logo_sme} alt="UiT logo" />
        </a>
    </div>
</footer>
