<script>
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';
	
	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>PP KHA. WAHID HASYIM BANGIL - Dashboard</title>
	<meta name="description" content="Dashboard PP KHA. WAHID HASYIM BANGIL - Informasi lengkap tentang pendidikan Islam" />
</svelte:head>

<div class="min-h-screen bg-gray-50">
	<Header />
	<main>
		{@render children?.()}
	</main>
	<Footer />
</div>
