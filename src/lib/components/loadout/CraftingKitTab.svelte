<script lang="ts">
    import { UserLoadout } from "#lib/class/UserLoadout.svelte.ts";

    let { data } : { data: UserLoadout } = $props();
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->

<div class="w-full">
    <div class="page md:px-10 px-8">
        <img src="assets/menu/needle_heading.png" class="header" alt="header" draggable="false"/>
        <div class="flex flex-wrap flex-row place-content-center">
            {#each { length: 5 }, index}
                <img class="size-24 object-contain" src="assets/menu/crafting_kit.png" alt="kit"/>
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

    .header {
        width: 20rem;
        padding-top: 3rem;
        padding-bottom: 2rem;
        user-select: none;
    }
</style>
