<script lang="ts">
    // @ts-expect-error The package is a JavaScript-only dependency.
    import SvelteCarousel from 'svelte-carousel';
    import { UserLoadout } from "#lib/class/UserLoadout.svelte.ts";
    
    import { ToolType } from '#lib/enums/ToolType.ts';
    import { SkillType } from '#lib/enums/SkillType.ts';

    import { TOOLS_BLUE } from "#lib/objects/ToolsBlue.ts";
    import { TOOLS_YELLOW } from "#lib/objects/ToolsYellow.ts";

    import SlotUI from '../crest/SlotUI.svelte';
    import { SlotType } from '#lib/enums/SlotType.ts';
    import { LoadoutTabMenuState } from '#lib/class/LoadoutTabMenuState.svelte.ts';
    import type { CrestMenuState } from '#lib/class/CrestMenuState.svelte.ts';
    import { TOOL_DATA } from '#lib/objects/ToolData.ts';
    import { SKILL_DATA } from "#lib/objects/SkillData.ts";
    import LoadoutItemToolTip from '../common/LoadoutItemToolTip.svelte';

    import { browser } from '$app/environment';

    let { data } : { data: UserLoadout } = $props();
    let toolCarousel: SvelteCarousel;

    let loadoutTabMenuState: LoadoutTabMenuState = $derived(data.loadoutTabMenuState);
    let crestMenuState: CrestMenuState = $derived(data.crestMenuState);

    let skillInfo = $derived(loadoutTabMenuState.skillInfo);

    function HandleSkillClick(e: Event, skillType: SkillType) {
        if (data.HasSkill(skillType)) return;
        if (loadoutTabMenuState.selectedSkill === skillType)
            loadoutTabMenuState.EquipSkill();
        else
            loadoutTabMenuState.SelectSkill(skillType);
        e.stopPropagation();
    }

    // modified data needed to change the appearance of the tool tab item to show the direction in which the tool is equipped on the crest board
    let redToolInfo = $derived(loadoutTabMenuState.redToolInfo);

    function HandleArrowClick(e: any, isPrev: boolean) {
        if (isPrev)
            toolCarousel.goToPrev();
        else
            toolCarousel.goToNext();
        e.stopPropagation();
    }

    function HandleToolClick(e: any, toolType: ToolType) {
        if (loadoutTabMenuState.IsToolDisabled(toolType)) return;   // ignore disabled tools
        if (loadoutTabMenuState.selectedTool === toolType)
            loadoutTabMenuState.EquipTool();
        else
            loadoutTabMenuState.SelectTool(toolType);
        e.stopPropagation();
    }
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->

<div class="w-full pt-2 pb-8">

    {#if browser}
        <SvelteCarousel bind:this={toolCarousel} initialPageIndex={loadoutTabMenuState.activeToolPageType}  on:pageChange={ (event: { detail: number; }) => { 
            if (event.detail !== null)  // event is called before mount (which sets the current_tool_page_index to null)
                loadoutTabMenuState.activeToolPageType = event.detail;                  
        }}>

        <!-- Left Carousel Arrow -->
        <div slot="prev" class="arrow-container hidden md:block arrow-container"  draggable="false" onclick={(e) => { HandleArrowClick(e, true); }}>
            <img src="assets/menu/silksong_arrow.png" alt="arrow" class="rotate-180 arrows" draggable="false"/>
        </div>

        <!-- Red Tools -->
        <div class="page">
            <img src="assets/menu/red_tools_heading.png" class="red tool header" alt="header" draggable="false"/>

            <div class="tools-container">
            {#each redToolInfo as info (info.toolType)}
                <div class="relative max-w-20 max-h-22 mx-1 my-1 lg:mx-0.5 items-center group clickable" onclick={ (e) => { 
                        if (crestMenuState.activeSlot?.type === SlotType.Attack)
                            HandleToolClick(e, info.toolType )
                    }}>
                    <div class="origin-top-left scale-60">
                        <SlotUI 
                            slotType={SlotType.Attack} 
                            toolType={info.toolType} 
                            slotDirection={info.direction}
                            isSelected={loadoutTabMenuState.selectedTool === info.toolType} 
                            isGlow={data.HasTool(info.toolType)} 
                            isVenom={data.HasTool(ToolType.PollipPouch)}
                            isDisabled={loadoutTabMenuState.IsToolDisabled(info.toolType)}
                            slotVisible={true}
                            />
                        
                        <!-- Tool Tip Label -->
                        <span class="absolute -top-18 left-16 -translate-x-1/2 z-10 scale-0 group-hover:scale-100 transition-all">
                            <LoadoutItemToolTip text={TOOL_DATA[info.toolType].name} dlc={TOOL_DATA[info.toolType].dlc}/>
                        </span>
                    </div>
                </div>
            {/each}
            </div>
        </div>

        <!-- Blue Tools -->
        <div class="page">
            <img src="assets/menu/blue_tools_heading.png" class="blue tool header" alt="header" draggable="false"/>

            <!-- <div class="tools-container" style={`pointer-events: ${toolTabMenuState.activeToolPageType === SlotType.Defense ? "all" : "none"};`}> -->
            <div class="tools-container">
            {#each TOOLS_BLUE as toolType (toolType)}
                <div class="w-20 h-22 mx-1 my-1 lg:mx-0.5 group clickable" onclick={ (e) => { 
                        if (crestMenuState.activeSlot?.type === SlotType.Defense)
                            HandleToolClick(e, toolType )
                    }}>
                    <div class="origin-top-left scale-60">
                        <SlotUI 
                            slotType={SlotType.Defense} 
                            toolType={toolType} 
                            isSelected={loadoutTabMenuState.selectedTool === toolType} 
                            isGlow={data.HasTool(toolType)} 
                            isVenom={data.HasTool(ToolType.PollipPouch)}
                            isDisabled={loadoutTabMenuState.IsToolDisabled(toolType)}
                            slotVisible={true}
                            />

                        <!-- Tool Tip Label -->
                        <span class="absolute -top-18 left-16 -translate-x-1/2 z-10 scale-0 group-hover:scale-100 transition-all">
                            <LoadoutItemToolTip text={TOOL_DATA[toolType].name} dlc={TOOL_DATA[toolType].dlc}/>
                        </span>
                    </div>
                </div>
            {/each}
            </div>
        </div>

        <!-- Yellow Tools -->
        <div class="page">
            <img src="assets/menu/yellow_tools_heading.png" class="yellow tool header" alt="header" draggable="false"/>

            <div class="tools-container">
            {#each TOOLS_YELLOW as toolType (toolType)}
                <div class="w-20 h-22 mx-2 my-1 group clickable" onclick={ (e) => { 
                        if (crestMenuState.activeSlot?.type === SlotType.Explore)
                            HandleToolClick(e, toolType )
                    }}>
                    <div class="origin-top-left scale-60">
                        <SlotUI 
                            slotType={SlotType.Explore} 
                            toolType={toolType} 
                            isSelected={loadoutTabMenuState.selectedTool === toolType} 
                            isGlow={data.HasTool(toolType)} 
                            isVenom={data.HasTool(ToolType.PollipPouch)}
                            isDisabled={loadoutTabMenuState.IsToolDisabled(toolType)}
                            slotVisible={true}
                            />

                        <!-- Tool Tip Label -->
                        <span class="absolute -top-18 left-16 -translate-x-1/2 z-10 scale-0 group-hover:scale-100 transition-all">
                            <LoadoutItemToolTip text={TOOL_DATA[toolType].name} dlc={TOOL_DATA[toolType].dlc}/>
                        </span>
                    </div>
                </div>
            {/each}
            </div>
        </div>

        <!-- Skills -->
        <div class="page md:px-8">
            <img src="assets/menu/silk_skill_heading.png" class="header" alt="header" draggable="false"/>

            <div class="tools-container">
            {#each skillInfo as info (info.skillType)}
                <div class="w-20 h-22 m-3 my-2 group clickable" onclick={ (e) => { 
                        if (crestMenuState.activeSlot?.type === SlotType.Skill)
                            HandleSkillClick(e, info.skillType )
                    }}>
                    <div class="origin-top-left scale-60">
                        <SlotUI 
                            slotType={SlotType.Skill} 
                            slotDirection={info.direction} 
                            skillType={info.skillType} 
                            isSelected={loadoutTabMenuState.selectedSkill === info.skillType} 
                            isGlow={data.HasSkill(info.skillType)}
                            isDisabled={data.HasSkill(info.skillType)}
                            slotVisible={true}
                            />

                            <!-- Tool Tip Label -->
                            <span class="absolute -top-18 left-16 -translate-x-1/2 z-10 scale-0 group-hover:scale-100 transition-all">
                                <LoadoutItemToolTip text={SKILL_DATA[info.skillType].name}/>
                            </span>
                    </div>
                </div>
            {/each}
            </div>
        </div>

        <!-- Left Carousel Arrow -->
        <div slot="next" class="arrow-container hidden md:block arrow-container"  draggable="false" onclick={(e) => { HandleArrowClick(e, false); }}>
            <img src="assets/menu/silksong_arrow.png" alt="arrow" class="arrows" draggable="false"/>
        </div>
        </SvelteCarousel>
    {/if}
</div>

<style>
    .page {
        place-items: center;
        flex-shrink: 0;
        width: 100%;
        padding-left: 1rem;
        padding-right: 1rem;
        grid-row: 1;
        grid-column: 1;
    }

    .header {
        width: 18rem;
        padding-top: 2rem;
    }

    .arrows {
        width: 2.25rem;
        height: 2.25rem;
    }

    img {
        user-select: none;
    }

    .arrow-container {
        place-content: center;
    }

    .tools-container {
        display: flex; 
        flex-wrap: wrap; 
        width: 95%; 
        place-content: center;
    }
</style>
