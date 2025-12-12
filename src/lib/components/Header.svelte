<script>
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import logo from '$lib/assets/logo.png';
	
	let mobileMenuOpen = $state(false);
	let dropdownOpen = $state(false);
	let dropdownElement;
	
	const mainNavigation = [
		{ name: 'Beranda', href: '/' },
		{ name: 'Identitas', href: '/identitas' },
		{ name: 'Visi Misi', href: '/visi-misi' },

		{ name: 'Info Terbaru', href: '/info' }
	];

	const secondaryNavigation = [

		{ name: 'Kajian Kitab', href: '/kajian' },
		{ name: 'Data Santri', href: '/santri' },
		{ name: 'PPDB', href: '/ppdb' },
		{ name: 'Prestasi', href: '/prestasi' }
	];

	const allNavigation = [...mainNavigation, ...secondaryNavigation];
	
	function toggleMobileMenu() {
		mobileMenuOpen = !mobileMenuOpen;
	}

	function toggleDropdown() {
		dropdownOpen = !dropdownOpen;
	}

	function closeDropdown() {
		dropdownOpen = false;
	}

	// Close dropdown when clicking outside
	function handleClickOutside(event) {
		if (dropdownElement && !dropdownElement.contains(event.target)) {
			dropdownOpen = false;
		}
	}

	onMount(() => {
		document.addEventListener('click', handleClickOutside);
		return () => {
			document.removeEventListener('click', handleClickOutside);
		};
	});
</script>

<header class="bg-emerald-600 shadow-lg sticky top-0 z-50">
	<nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="flex justify-between items-center h-16">
			<!-- Logo Section -->
			<div class="flex items-center flex-shrink-0">
				<a href="/" class="flex items-center">
					<img 
						src={logo} 
						alt="PONDOK PESANTREN PUTRI KHA. WAHID HASYIM BANGIL Logo" 
						class="w-12 h-12 mr-3 flex-shrink-0"
					/>
					<div class="text-white">
						<div class="text-lg font-bold leading-tight">PONDOK PESANTREN PUTRI</div>
						<div class="text-sm font-semibold text-emerald-100">KHA. WAHID HASYIM BANGIL</div>
					</div>
				</a>
			</div>
			
			<!-- Desktop Navigation -->
			<div class="hidden lg:flex items-center space-x-1 xl:space-x-2">
				{#each mainNavigation as item}
					<a 
						href={item.href}
						class="text-white hover:text-emerald-200 px-2 xl:px-3 py-2 rounded-md text-xs xl:text-sm font-medium transition-colors duration-200 {$page.url.pathname === item.href ? 'bg-emerald-700' : ''}"
					>
						{item.name}
					</a>
				{/each}
				
				<!-- Dropdown for secondary navigation -->
				<div class="relative" bind:this={dropdownElement}>
					<button
						onclick={toggleDropdown}
						class="text-white hover:text-emerald-200 px-2 xl:px-3 py-2 rounded-md text-xs xl:text-sm font-medium transition-colors duration-200 flex items-center"
					>
						Lainnya
						<svg class="ml-1 h-4 w-4 transition-transform duration-200 {dropdownOpen ? 'rotate-180' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
						</svg>
					</button>
					
					{#if dropdownOpen}
						<div class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
							{#each secondaryNavigation as item}
								<a
									href={item.href}
									onclick={closeDropdown}
									class="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors duration-150 {$page.url.pathname === item.href ? 'bg-emerald-100 text-emerald-700 font-medium' : ''}"
								>
									{item.name}
								</a>
							{/each}
						</div>
					{/if}
				</div>
			</div>
			
			<!-- Mobile menu button -->
			<div class="lg:hidden flex items-center">
				<!-- svelte-ignore a11y_consider_explicit_label -->
				<button
					onclick={toggleMobileMenu}
					class="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-emerald-200 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
				>
					<svg class="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
					</svg>
				</button>
			</div>
		</div>
		
		<!-- Mobile Navigation -->
		{#if mobileMenuOpen}
			<div class="lg:hidden">
				<div class="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-emerald-700 rounded-md mt-2">
					{#each allNavigation as item}
						<a
							href={item.href}
							onclick={() => mobileMenuOpen = false}
							class="text-white hover:text-emerald-200 block px-3 py-2 rounded-md text-base font-medium {$page.url.pathname === item.href ? 'bg-emerald-800' : ''}"
						>
							{item.name}
						</a>
					{/each}
				</div>
			</div>
		{/if}
	</nav>
</header>