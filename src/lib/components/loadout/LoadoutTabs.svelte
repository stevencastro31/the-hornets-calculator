<script lang="ts">
    import { LOADOUT_TAB_ICONS } from "#lib/objects/LoadoutTabIcons.ts";
    import { LoadoutTabType } from "#lib/enums/LoadoutTabType.ts";
    import { UserLoadout } from "#lib/class/UserLoadout.svelte.ts";

    import ToolTab from "./ToolTab.svelte";
    import CrestTab from "./CrestTab.svelte";
    import NeedleTab from "./NeedleTab.svelte";
    import type { LoadoutTabMenuState } from "#lib/class/LoadoutTabMenuState.svelte.ts";
    import CraftingKitTab from "./CraftingKitTab.svelte";

    let { data } : { data: UserLoadout } = $props();
    let loadoutTabMenuState: LoadoutTabMenuState = $derived(data.loadoutTabMenuState);

    let activeTabValue = $state(0);
    let tabItems = [
        { label: "Tools", value: LoadoutTabType.Tools, component: ToolTab }, 
        { label: "Crests", value: LoadoutTabType.Crests, component: CrestTab }, 
        // { label: "Skills", value: LoadoutTabType.Skills, component: SkillTab },      // merged with Tools Tab
        { label: "Needles", value: LoadoutTabType.Needles, component: NeedleTab },
        { label: "Crafting Kit", value: LoadoutTabType.Crafting, component: CraftingKitTab },
    ];

    // let previousToolPageType: SlotType | undefined = $state();
    const handleClick = (tabValue: string | number) => () => {
        activeTabValue = tabValue as number;
        // if (loadoutTabMenuState.activeToolPageType >= 0 && loadoutTabMenuState.activeToolPageType < 4)    // store tool state
        //     previousToolPageType = loadoutTabMenuState.activeToolPageType;
        // if (tabValue === LoadoutTabType.Skills)
        //     loadoutTabMenuState.activeToolPageType = SlotType.Skill;
        // else if (tabValue === LoadoutTabType.Tools)
        //     loadoutTabMenuState.activeToolPageType = previousToolPageType!;
        // else
        //     loadoutTabMenuState.activeToolPageType = -1;
    };
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->

<!-- Tab Buttons -->
<ul class="flex flex-wrap border-b border-b-white/50 pb-1 2xl:pb-0">
    {#each tabItems as tab, index (index)}
        <li class="m-2 2xl:ml-0 2xl:mb-0 clickable-tab bg-[#0A0A0C]" >
            <div class="border border-gray-400 hover:border-white transition-colors duration-250 rounded-xl 2xl:rounded-b-none flex p-2 flex-row place-items-center" class:border-white={activeTabValue === tab.value} onclick={handleClick(tab.value)} >

                <!-- handle a special case (combined tool and skill tab together) (this is to show 2 icons) -->
                {#if tab.value == LoadoutTabType.Tools}
                    <img class="size-8 md:size-10" src={`${LOADOUT_TAB_ICONS[tab.value]}`} alt="tab icon" draggable="false"/>
                    <p class="px-2 text-lg lg:text-xl">{tab.label} & Skills</p>
                    <img class="size-8 md:size-10" src={`${LOADOUT_TAB_ICONS[LoadoutTabType.Skills]}`} alt="tab icon" draggable="false"/>
                {:else}
                    <img class="size-8 md:size-10" src={`${LOADOUT_TAB_ICONS[tab.value]}`} alt="tab icon" draggable="false"/>
                    <p class="px-2 text-lg lg:text-xl">{tab.label}</p>
                {/if}
            </div>  
        </li>
    {/each}
</ul>

<!-- Tab Content -->
{#each tabItems as tab, index  (index)}
    {#if activeTabValue == tab.value}
        <div class="flex grow">
            <tab.component data={data}/>
        </div>
    {/if}
{/each}

<style>
    img {
        object-fit: contain;
        user-select: none;
    }

    .clickable-tab {
        cursor: pointer;
        transition: transform 100ms;
    }

    .clickable-tab:active {
        /* transform: scale(0.95); */
        transform: translate(8px, 0px);
    }
</style>

