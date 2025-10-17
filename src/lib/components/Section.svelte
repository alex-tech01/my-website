<script lang="ts">
    export let title = "";
    export let subtitle = "";
</script>

<section class="py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {#if title}<h2 class="text-2xl sm:text-3xl font-bold mb-2">
                {title}
            </h2>{/if}
        {#if subtitle}<p class="text-gray-600 mb-8">{subtitle}</p>{/if}
        <slot />
    </div>
</section>
