<script lang="ts">
    export let title: string;
    export let desc: string;
</script>

<div
    class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition"
>
    <div class="text-lg font-semibold mb-2">{title}</div>
    <p class="text-sm text-gray-600">{desc}</p>
</div>
