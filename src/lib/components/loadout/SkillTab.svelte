<script lang="ts">    
    import { UserLoadout } from "#lib/class/UserLoadout.svelte.ts";
    import { LoadoutTabMenuState } from "#lib/class/LoadoutTabMenuState.svelte.ts";
    import { CrestMenuState } from "#lib/class/CrestMenuState.svelte.ts";
    import { SlotType } from "#lib/enums/SlotType.ts";
    import SlotUI from "../crest/SlotUI.svelte";
    import type { SkillType } from "#lib/enums/SkillType.ts";
    import { SKILL_DATA } from "#lib/objects/SkillData.ts";

    let { data } : { data: UserLoadout } = $props();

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
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->

<div class="w-full">
    <div class="page md:px-8">
        <img src="assets/menu/silk_skill_heading.png" class="header" alt="header" draggable="false"/>

        <div class="tools-container">
        {#each skillInfo as info (info.skillType)}
            <div class="w-20 h-22 m-3 my-2 group" onclick={ (e) => { 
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
                        <span class="absolute -top-18 left-16 -translate-x-1/2 z-10 scale-0 group-hover:scale-100 tool-tip transition-all">{SKILL_DATA[info.skillType].name}</span>
                </div>
            </div>
        {/each}
        </div>
    </div>
</div>

<style>
    .page {
        place-items: center;
        flex-shrink: 0;
        width: 100%;
    }

    .tools-container {
        display: flex; 
        flex-wrap: wrap; 
        width: 95%; 
        place-content: center;
    }

    .header {
        width: 18rem;
        padding-top: 3rem;
        user-select: none;
    }

    img {
        user-select: none;
    }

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
