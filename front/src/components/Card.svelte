<script lang="ts">
    let { children, p = 4 } = $props();
</script>

<div
    class="card preset-filled-surface-50-950 outline-surface-200-800 w-full p-4 shadow-md outline"
>
    {@render children?.()}
</div>
