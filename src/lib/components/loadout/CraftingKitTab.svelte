<script lang="ts">
    import { UserLoadout } from "#lib/class/UserLoadout.svelte.ts";

    let { data } : { data: UserLoadout } = $props();
    let hoverIndex = $state(-1);
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->

<div class="w-full">
    <div class="page md:px-10">
        <img src="assets/menu/needle_heading.png" class="header" alt="header" draggable="false"/>
        <div class="flex flex-nowrap flex-row place-content-center">
            {#each { length: 5 }, index}
                <!-- svelte-ignore a11y_mouse_events_have_key_events -->
                <!-- svelte-ignore event_directive_deprecated -->
                <div class="relative clickable" 
                    on:mouseover={() => {
                        hoverIndex = index;  
                    }}
                    on:mouseleave={() => {
                        hoverIndex = -1;
                    }}
                    on:click={() => {
                        if (index == data.craftingKitLevel) return;
                        data.craftingKitLevel = index;
                    }}>
                    <img class="size-24 object-contain brightness-50" 
                        src={index < 1 ? "assets/menu/crafting_kit.png" : "assets/menu/crafting_kit_upgrade.png"}
                        alt="kit" 
                        class:brightness-100={(data.craftingKitLevel + 1 > index) || hoverIndex + 1 > index} draggable=false/>
                </div>
            {/each}
        </div>
        <p class="pt-8 text-xl">Crafting Kit Lvl. {data.craftingKitLevel + 1}</p>
    </div>
</div>

<style>
    .page {
        place-items: center;
        flex-shrink: 0;
        width: 100%;
        padding-bottom: 1rem;
    }

    .header {
        width: 20rem;
        padding-top: 3rem;
        padding-bottom: 3rem;
        user-select: none;
    }

    img {
        user-select: none;
    }
</style>
