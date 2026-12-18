<script lang="ts">
    import { HUD_DATA } from "#lib/objects/HUDData.ts";
    import { HUD_UIS } from "#lib/objects/HudUI.ts";
    import { CrestType } from "#lib/enums/CrestType.ts";
    import type { HUDInfo } from "#lib/types/HUDInfo.ts";
    import { HUDState } from "#lib/types/HUDState.ts";
    import MaskSlot from "./MaskSlot.svelte";
    import { UserLoadout } from "#lib/class/UserLoadout.svelte.ts";
    import { ToolType } from "#lib/enums/ToolType.ts";
    import { MaskType } from "#lib/enums/MaskType.ts";
    import SpoolHUD from "./SpoolHUD.svelte";

    let { loadout }: { loadout: UserLoadout } = $props();
    let crestType: CrestType = $derived(loadout.crest);
    let isActive = $derived(loadout.crestIsActive);
    let displayedCrest = $state<CrestType>(loadout.crest);

    async function preload(path: string) {
        const img = new Image();
        img.src = path;
        try {
            await img.decode();
        } catch {
            // handle failed image loading if necessary
        }
    }

    $effect(() => {
        const nextCrest = crestType;
        let cancelled = false;

        let inactivePath = HUD_UIS[nextCrest];
        const paths = [inactivePath];

        if (HUD_DATA[nextCrest][HUDState.ACTIVE] != undefined) {
            let activePath = inactivePath.slice(0, 11) + "active/" + inactivePath.slice(11);
            paths.push(activePath);
        }

        Promise.all(paths.map(preload)).then(() => {
            if (!cancelled) {
                displayedCrest = nextCrest;
            }
        });
        return () => { cancelled = true; };
    });

    let crestHUDInfo = $derived(HUD_DATA[displayedCrest][HUDState.INACTIVE]);
    let crestHUDPath = $derived(HUD_UIS[displayedCrest]);
    let crestHUDInfoActive = $derived(HUD_DATA[displayedCrest][HUDState.ACTIVE]);
    let crestHUDPathActive = $derived(
        crestHUDPath.slice(0, 11) + "active/" + crestHUDPath.slice(11)
    );
    let noActive = $derived(crestHUDInfoActive == undefined);

    // let { crestHUDInfo, crestHUDPath }: { crestHUDInfo: HUDInfo | undefined, crestHUDPath: string } = $derived.by(() => {
    //     let info: HUDInfo | undefined;
    //     let path: string = HUD_UIS[crestType];
    //     if (isActive) info = HUD_DATA[crestType][HUDState.ACTIVE];
    //     if (info === undefined)
    //         info = HUD_DATA[crestType][HUDState.INACTIVE];
    //     else
    //         path = path.slice(0, 11) + "active/" + path.slice(11);
    //     return { crestHUDInfo: info, crestHUDPath: path };
    // });

    /// how about render both versions and just swap visiblity

    let totalMasks = $derived(loadout.HasTool(ToolType.PlasmiumPhial) ? 7 : 6);
    let hasDeepPearl = $derived(loadout.HasTool(ToolType.DeepPearl));
    let hasBarbedBracelet = $derived(loadout.HasTool(ToolType.BarbedBracelet));
    let hasPlasmiumPhial = $derived(loadout.HasTool(ToolType.PlasmiumPhial));
    let hasFracturedMask = $derived(loadout.HasTool(ToolType.FractuedMask));
    let hasPollipPouch = $derived(loadout.HasTool(ToolType.PollipPouch))
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->

<div class="relative w-156 h-52">
    <!-- Crest HUD -->
     <div class="absolute h-fit w-fit left-0 top-0">
        <div class="relative w-120 h-38">
            <div class="dev outer-circle flex items-center justify-center" onclick={() => { loadout.ToggleCrest(); }} ><div class="inner-circle"></div></div>
            <div class="dev line"></div>

            <img src={crestHUDPath} alt="crest HUD" class="absolute" style={`top: ${(crestHUDInfo!.top + 4) * 0.25}rem; left: ${((crestHUDInfo!.left + 12) * 0.25) - 2}rem; scale: ${crestHUDInfo!.scale}%;`} class:invisible={isActive && !noActive}/>
            {#if !noActive}
                <img src={crestHUDPathActive} alt="crest HUD" class="absolute" style={`top: ${(crestHUDInfoActive!.top + 4) * 0.25}rem; left: ${((crestHUDInfoActive!.left + 12) * 0.25) - 2}rem; scale: ${crestHUDInfoActive!.scale}%;`} class:invisible={!isActive}/>
            {/if}
        </div>
     </div>

    <!-- Masks -->
    <div class="absolute flex flex-row left-40 top-12">

        {#each { length: totalMasks }, i}
            {#if hasFracturedMask && i === 0}
                <MaskSlot type={MaskType.Fractured} index={i}/>
            {:else if hasPlasmiumPhial && i === 6}
                <MaskSlot type={MaskType.Plasmium} isVenom={hasPollipPouch} index={i} hasShield={hasDeepPearl && i + 1 === totalMasks}/>
            {:else}
                <MaskSlot isBarbed={hasBarbedBracelet} index={i} hasShield={hasDeepPearl && i + 1 === totalMasks}/>
            {/if}
        {/each}

        <!-- {#if loadout.HasTool(ToolType.FractuedMask)}
            <MaskSlot type={MaskType.Fractured}/>
        {/if}
        {#each { length: loadout.HasTool(ToolType.FractuedMask) ? 6 : 7 }, i}
            <MaskSlot isBarbed={loadout.HasTool(ToolType.BarbedBracelet)} index={i}/>
        {/each}
        {#if loadout.HasTool(ToolType.PlasmiumPhial)}
            <MaskSlot type={MaskType.Plasmium} isVenom={loadout.HasTool(ToolType.PollipPouch)}/>
        {/if} -->
    </div>

    <!-- Spool HUD -->
    <div class="absolute left-6 top-36 scale-80">
        <SpoolHUD loadout={loadout}/>
    </div>
</div>

<style>
    .dev {
        opacity: 0;
    }

    .outer-circle {
        border-radius: 50%;
        border: 2px dotted green;
        height: 4rem;
        left: 5rem;
        position: absolute;
        top: 4rem;
        visibility: visible;
        width: 4rem;
        z-index: 10;
    }

    .inner-circle {
        border-radius: 50%;
        border: 2px dotted red;
        height: 1.5rem;
        left: 20rem;
        top: 0;
        width: 1.5rem;
        z-index: 10;
    }

    .line {
        border: 0.5px dotted black;
        left: 0rem;
        top: 6rem;
        width: 100%;
        z-index: 15;
    }

    img {
        user-select: none;
    }
</style>


