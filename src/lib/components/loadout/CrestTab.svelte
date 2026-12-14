<script lang="ts">
    import { UserLoadout } from "#lib/class/UserLoadout.svelte.ts";
    import { CrestType } from "#lib/enums/CrestType.ts";
    import { CREST_DATA } from "#lib/objects/CrestData.ts";
    import CrestSlot from "../crest/CrestSlot.svelte";

    let { data } : { data: UserLoadout } = $props();
    let crests = [CrestType.Architect, CrestType.Beast, CrestType.Cursed, CrestType.Hunter2, CrestType.Hunter3, CrestType.Hunter4, CrestType.Reaper, CrestType.Seafarer, CrestType.Seafarer2, CrestType.Shaman, CrestType.Wanderer, CrestType.Witch];
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->

<div class="w-full">
    <div class="page md:px-4">
        <img src="assets/menu/crest_heading.png" class="header" alt="header" draggable="false"/>
        <div class="flex flex-wrap flex-row place-content-center">
        {#each crests as crestType (crestType)}
            <div class="relative group" onclick={() => { data.SetCrestType(crestType); }}>
                <CrestSlot crestType={crestType} isSelected={crestType === data.crest}/>

                <!-- Tool Tip Label -->
                <span class="absolute -top-12 left-18 -translate-x-1/2 z-10 scale-0 group-hover:scale-100 tool-tip transition-all">{CREST_DATA[crestType].name} Crest</span>
            </div>
        {/each}
        </div>

        <!-- maybe add glow -->
    </div>
</div>

<style>
    .header {
        width: 18rem;
        padding-top: 2rem;
        user-select: none;
        padding-bottom: 1rem;
    }

    .page {
        place-items: center;
        flex-shrink: 0;
        width: 100%;
    }

    .tool-tip {
        background-color: #030712;
        border: 1px solid white;
        border-radius: 1rem;
        padding-top: 0.75rem;
        padding-bottom: 0.75rem;
        padding-left: 1rem;
        padding-right: 1rem;
        width: max-content;
        font-size: 1rem;
        text-align: center;
        white-space: nowrap;
        font-weight: 500; 
    }
</style>
