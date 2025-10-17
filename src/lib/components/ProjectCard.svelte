<script lang="ts">
    export let title: string;
    export let img: string;
    export let location: string;
    export let scope: string;
</script>

<div class="rounded-xl overflow-hidden border border-gray-200 bg-white">
    <img src={img} alt={title} class="w-full h-56 object-cover" />
    <div class="p-4">
        <div class="font-semibold">{title}</div>
        <div class="text-sm text-gray-500">{location}</div>
        <p class="text-sm text-gray-600 mt-2">{scope}</p>
    </div>
</div>
