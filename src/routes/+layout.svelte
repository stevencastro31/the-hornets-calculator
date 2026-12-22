<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.png';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="canonical" href="https://stevencastro31.github.io/the-hornets-calculator/"/>

	<title>Hornet's Calculator</title>
	<meta name="description" content="Calculate Hornet's damage in Hollow Knight: Silksong using different tools, skills, crests, and effects."/>
    <meta name="keywords" content="silksong calculator, hollow knight silksong, hornet damage calculator, silksong damage, hornet loadout, damage analysis, sea of sorrow, shaw, pharloom, hkss"/>

	<!-- OpenGraph -->
    <meta property="og:title" content="Hornet's Calculator" />
    <meta property="og:description" content="A damage analysis tool for Team Cherry's Hollow Knight: Silksong."/>
    <meta property="og:image" content="https://stevencastro31.github.io/the-hornets-calculator/hornet_calculator.png"/>
    <meta property="og:url" content="https://stevencastro31.github.io/the-hornets-calculator">
    <meta property="og:type" content="website" />

	<meta property="og:site_name" content="Hornet's Calculator"/>
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>
{@render children()}
