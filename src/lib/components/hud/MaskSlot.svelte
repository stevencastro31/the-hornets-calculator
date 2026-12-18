<script lang="ts">
    import { MaskType } from "#lib/enums/MaskType.ts";

    let { type = MaskType.Mask, isBarbed = false, isVenom = false, index = 0, hasShield = false }: { type?: MaskType, isBarbed?: boolean, isVenom?: boolean, index?: number, hasShield?: boolean } = $props();
</script>

<!-- 8:11 ratio  32:44 -->
<div class="h-24 w-14 flex items-center justify-center relative">
    {#if type == MaskType.Mask}
        {#if isBarbed}
            {#if index % 2 === 0}
                <img src="assets/hud/mask_barbed1.png" alt="mask" class="barbed-slot1"/>
            {:else}
                <img src="assets/hud/mask_barbed2.png" alt="mask" class="barbed-slot2"/>
            {/if}
        {:else}
            <img src="assets/hud/mask2.png" alt="mask" class="mask-slot"/>
        {/if}
    {:else if type == MaskType.Fractured}
        <img src="assets/hud/mask_fractured.png" alt="mask" class="fractured-slot"/>
    {:else}
        {#if isVenom}
            <img src="assets/hud/mask_plasmium_venom.png" alt="mask" class="plasmium-slot"/>
        {:else}
            <img src="assets/hud/mask_plasmium.png" alt="mask" class="plasmium-slot"/>
        {/if}
    {/if}

    {#if hasShield}
        <img src="assets/hud/deep_pearl_shield.png" alt="mask" class="absolute deep-pearl-shield"/>
    {/if}
</div>

<style>
    .mask-slot {
        height: 50px;
        width: 34px;
        user-select: none;
    }

    .barbed-slot1 {
        height: 80px;
        width: 54px;
        margin-top: 8px;
        user-select: none;
    }

    .barbed-slot2 {
        height: 80px;
        width: 54px;
        margin-top: 6px;
        margin-left: 3px;
        user-select: none;
    }

    .plasmium-slot {
        height: 58px;
        width: 44px;
        user-select: none;
    }

    .fractured-slot {
        height: 58px;
        width: 48px;
        user-select: none;
    }

    .deep-pearl-shield {
        height: 56px;
        width: 40px;
        user-select: none;
        opacity: 0.8;
    }
</style>
