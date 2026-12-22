<script lang="ts">
    import EnemiesSection from "#lib/components/section/EnemiesSection.svelte";
    import StatisticSection from "#lib/components/section/StatisticSection.svelte";
    import LoadoutSection from "#lib/components/section/LoadoutSection.svelte";
    import InfoButton from "#lib/components/common/InfoButton.svelte";

    import { UserLoadout } from "#lib/class/UserLoadout.svelte.ts";
    import AboutOverlay from "#lib/components/common/AboutOverlay.svelte";
    import { onMount } from "svelte";

    //#region animated background | source: https://animshelf.dev/backgrounds/embers
    let canvas;
    onMount(() => {
        const c = canvas;
        const ctx = c.getContext('2d');

        const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
        let density = 100;
        const speed = 1;
        const sway = 0.75;
        const glow = 0.5;
        let bghex = "#0A0A0C";

        let w, h;
        let animationFrame;

        function fit() {
            const d = Math.min(devicePixelRatio || 1, 2);
            w = c.clientWidth;
            h = c.clientHeight;
            c.width = w * d;
            c.height = h * d;
            ctx.setTransform(d, 0, 0, d, 0, 0);
        }

        fit();
        density = Math.min(100, Math.floor(w! * h! / 25000));

        const observer = new ResizeObserver(fit);
        observer.observe(c);

        const em = Array.from({ length: density }, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            v: 0.4 + Math.random() * 0.9,
            size: 0.6 + Math.random() * 1.7,
            hue:  4 + Math.random() * 2,
            ph: Math.random() * 6.2832
        }));

        function draw(t) {
            // background
            ctx.fillStyle = bghex;
            ctx.fillRect(0, 0, w, h);

            // fire
            const gradient = ctx.createRadialGradient(
                w * 0.5, 
                h * 1.05, 
                0,
                w * 0.5, 
                h * 1.05, 
                h * 0.85
            );
            gradient.addColorStop(0, 'rgba(178, 69, 62, 0.35)');
            gradient.addColorStop(0.35, 'rgba(178, 69, 62, 0.20)');
            gradient.addColorStop(0.7, 'rgba(178, 69, 62, 0.06)');
            gradient.addColorStop(1, 'rgba(178, 69, 62, 0)');
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, w, h);

            // ember
            ctx.globalCompositeOperation = 'lighter';
            for (const e of em) {
                e.y -= speed * e.v;
                e.x += Math.sin(t * 1.2 + e.ph) * sway * 0.5;

                if (e.y < -8) {
                    e.y = h + Math.random() * 30;
                    e.x = Math.random() * w;
                }

                if (e.x < 0) e.x += w;
                else if (e.x > w) e.x -= w;

                const flick = 0.7 + 0.3 * Math.sin(t * 7 + e.ph * 3);
                const a = Math.max(0, Math.min(1, e.y / h)) * flick;

                ctx.globalAlpha = a * 0.3;
                ctx.fillStyle = `hsl(${e.hue}, 55%, 48%)`;
                ctx.beginPath();
                ctx.arc(e.x, e.y, e.size * (2.4 + glow * 3), 0, 6.2832);
                ctx.fill();

                ctx.globalAlpha = a;
                ctx.fillStyle = `hsl(${e.hue + 2}, 65%, 65%)`;
                ctx.beginPath();
                ctx.arc(e.x, e.y, e.size, 0, 6.2832);
                ctx.fill();
            }

            ctx.globalCompositeOperation = 'source-over';
            ctx.globalAlpha = 1;
        }

        let t0 = performance.now();

        function loop() {
            draw((performance.now() - t0) / 1000);
            animationFrame = requestAnimationFrame(loop);
        }

        if (reduce) draw(0);
        else loop();

        return () => {
            cancelAnimationFrame(animationFrame);
            observer.disconnect();
        };
    });
    //#endregion

    let loadout: UserLoadout = new UserLoadout();
    let showOverlay: boolean = $state(false);
</script>


<canvas bind:this={canvas} class="fixed inset-0 block w-full h-full -z-10"></canvas>

<div class="font-roboto text-white flex flex-col place-content-center relative" draggable="false">
    <!-- Header -->
    <div class="sticky w-screen top-0 z-200 bg-[#0A0A0C] md:bg-transparent">
        <div class="w-full flex flex-col bg-[url(/assets/banner/marrow.png)] bg-contain bg-no-repeat">
            <div class="flex place-content-between h-20 items-center">
                <div class="flex items-center px-12 gap-4">
                    <img src="assets/menu/silksong_icon.png" alt="icon" class="size-10"/>
                    <span class="text-xl md:text-3xl font-semibold text-shadow-lg">Hornet's Calculator</span>
                </div>

                {#if !showOverlay}
                    <InfoButton bind:checked={showOverlay}/>
                {/if}

            </div>
            <div class="flex flex-row gap-4 px-8 pb-4 xl:hidden">
                <a href="#enemies">Enemies</a>
                <a href="#loadout">Loadout</a>
                <a href="#statistics">Statistics</a>
            </div>
        </div>
    </div>

    <!-- Sections -->
    <div class="h-full w-full flex-1 min-h-0 xl:grid xl:grid-cols-10 xl:gap-8 xl:px-24 px-8">
        <div class="col-span-3" id="enemies">
            <EnemiesSection data={loadout}/>
        </div>
        <div class="col-span-4" id="loadout">
            <LoadoutSection data={loadout}/>
        </div>
        <div class="col-span-3" id="statistics">
            <StatisticSection data={loadout}/>
        </div>
    </div>

    <!-- Overlay -->
    {#if showOverlay}
        <div class="bg-black/80 h-full w-screen z-300 absolute top-0 left-0 place-content-center place-items-center pointer-events-none">
            <div class="fixed right-0 top-0 pointer-events-auto">
                <InfoButton bind:checked={showOverlay}/>
            </div>

            <div class="fixed left-1/2 -translate-x-1/2 top-20 2xl:top-1/2 2xl:-translate-y-1/2 w-4/5 xl:w-3/7 pointer-events-auto">
                <AboutOverlay/>
            </div>
        </div>
    {/if}
</div>

<style>
    :global(body) {
		background-color: #0A0A0C;
	}

    img {
        user-select: none;
    }
</style>