<script lang="ts">
    let { text, dlc } : { text: string, dlc?: string } = $props();
</script>

<div class="tool-tip transition-all flex flex-row items-center">
    {#if dlc === "SOS"}
        <img src="assets/menu/sea_of_sorrow_expansion_icon.png" class="size-8 mr-1" alt="SOS"/>
    {/if}
    <span>{text}</span>
</div>

<style>
    .tool-tip {
        background-color: #030712;
        border: 1px solid white;
        border-radius: 1rem;
        padding: 0.75rem;
        width: max-content;
        font-size: 1.5rem;
        text-align: center;
        white-space: nowrap;
        font-weight: 500; 
    }
</style>