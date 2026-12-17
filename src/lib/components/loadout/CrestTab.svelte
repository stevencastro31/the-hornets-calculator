<script lang="ts">
    import { UserLoadout } from "#lib/class/UserLoadout.svelte.ts";
    import { CrestType } from "#lib/enums/CrestType.ts";
    import { CREST_DATA } from "#lib/objects/CrestData.ts";
    import CrestSlot from "../crest/CrestSlot.svelte";
    import LoadoutItemToolTip from "../common/LoadoutItemToolTip.svelte";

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
            <div class="relative group clickable" onclick={() => { data.SetCrestType(crestType); }}>
                <CrestSlot crestType={crestType} isSelected={crestType === data.crest}/>

                <!-- Tool Tip Label -->
                <span class="absolute -top-12 left-18 -translate-x-1/2 z-10 scale-0 group-hover:scale-100 transition-all tool-tip">
                    <LoadoutItemToolTip text={`${CREST_DATA[crestType].name} Crest`} dlc={CREST_DATA[crestType].dlc}/>
                </span>
            </div>  
        {/each}
        </div>

        <!-- maybe add asset glow -->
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

    :global(.tool-tip .tool-tip)  {
        padding-top: 0.5rem;
        padding-bottom: 0.5rem;
        padding-left: 0.75rem;
        padding-right: 0.75rem;
        width: max-content;
        font-size: 1rem;
    }
</style>
