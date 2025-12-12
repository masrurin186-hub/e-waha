<script>
	import { onMount } from 'svelte';
	import wahaBackground from '$lib/assets/waha.jpg';
	
	let currentImageIndex = $state(0);
	const heroImages = [
		'/images/hero1.jpg',
		'/images/hero2.jpg', 
		'/images/hero3.jpg'
	];
	
	let stats = $state({
		santri: 0,
		pengajar: 0,
		prestasi: 0,
		tahunBerdiri: 0
	});
	
	const finalStats = {
		santri: 700,
		pengajar: 100,
		prestasi: 200,
		tahunBerdiri: 1972
	};
	
	onMount(() => {
		// Hero image slider
		const imageInterval = setInterval(() => {
			currentImageIndex = (currentImageIndex + 1) % heroImages.length;
		}, 5000);
		
		// Stats counter animation
		const duration = 2000;
		const startTime = Date.now();
		
		const animate = () => {
			const elapsed = Date.now() - startTime;
			const progress = Math.min(elapsed / duration, 1);
			
			stats.santri = Math.floor(finalStats.santri * progress);
			stats.pengajar = Math.floor(finalStats.pengajar * progress);
			stats.prestasi = Math.floor(finalStats.prestasi * progress);
			stats.tahunBerdiri = Math.floor(finalStats.tahunBerdiri * progress);
			
			if (progress < 1) {
				requestAnimationFrame(animate);
			}
		};
		
		setTimeout(() => animate(), 500);
		
		return () => {
			clearInterval(imageInterval);
		};
	});
	
	const features = [
		{
			title: 'Pendidikan Berkualitas',
			description: 'Kurikulum terintegrasi antara pendidikan agama dan umum',
			icon: '📚'
		},
		{
			title: 'Lingkungan Islami',
			description: 'Suasana pesantren yang kondusif untuk pembentukan karakter',
			icon: '🕌'
		},
		{
			title: 'Fasilitas Modern',
			description: 'Sarana dan prasarana pendidikan yang lengkap dan modern',
			icon: '🏢'
		},
		{
			title: 'Prestasi Gemilang',
			description: 'Berbagai prestasi di tingkat daerah, nasional, dan internasional',
			icon: '🏆'
		}
	];
	
	const quickLinks = [
		{ name: 'Pendaftaran Santri Baru', href: '/ppdb', color: 'bg-emerald-600 hover:bg-emerald-700' },
		{ name: 'Info Biaya Pendidikan', href: '/biaya', color: 'bg-blue-600 hover:bg-blue-700' },
		{ name: 'Kajian Kitab Terbaru', href: '/kajian', color: 'bg-purple-600 hover:bg-purple-700' },
		{ name: 'Prestasi Santri', href: '/prestasi', color: 'bg-orange-600 hover:bg-orange-700' }
	];
</script>

<svelte:head>
	<title>Beranda - PP KHA. WAHID HASYIM BANGIL</title>
	<meta name="description" content="Selamat datang di PP KHA. WAHID HASYIM BANGIL - Pendidikan Islam Terpadu berkualitas tinggi" />
</svelte:head>

<!-- Apply army green to white background -->
<div class="min-h-screen bg-gradient-to-b from-[#4B5320] to-white">

<!-- Hero Section -->
<section class="relative h-screen flex items-center justify-center overflow-hidden">
	<!-- Background Image with Overlay -->
	<div class="absolute inset-0 bg-cover bg-center bg-no-repeat" style="background-image: url('{wahaBackground}');">
		<div class="absolute inset-0 bg-gradient-to-r from-emerald-900/70 to-emerald-700/50"></div>
	</div>
	
	<!-- Hero Content -->
	<div class="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
		<div class="mb-8">
			
			<h1 class="text-4xl sm:text-6xl font-bold mb-6">
				Pesantren <span class="text-emerald-300">Waha</span>
			</h1>
			<p class="text-xl sm:text-2xl mb-8 text-emerald-100">
				Pendidikan Islam Terpadu Berkualitas Tinggi
			</p>
			<p class="text-lg mb-12 max-w-2xl mx-auto text-gray-200">
				Membentuk generasi Qur'ani yang berakhlak mulia, berprestasi, dan siap menghadapi tantangan zaman dengan landasan nilai-nilai Islam yang kuat.
			</p>
		</div>
		
		<div class="flex flex-col sm:flex-row gap-4 justify-center">
			<a href="/ppdb" class="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200">
				Daftar Sekarang
			</a>
			<a href="/identitas" class="bg-transparent border-2 border-white text-white hover:bg-white hover:text-emerald-600 px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200">
				Tentang Kami
			</a>
		</div>
	</div>
	
	<!-- Scroll Indicator -->
	<div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
		<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
		</svg>
	</div>
</section>


<!-- Features Section -->
<section class="bg-gray-50 py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-16">
			<h2 class="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Keunggulan Pesantren Waha</h2>
			<p class="text-xl text-gray-600 max-w-2xl mx-auto">Mengapa memilih Pesantren Waha untuk pendidikan putra-putri Anda</p>
		</div>
		
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
			{#each features as feature}
				<div class="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
					<div class="text-4xl mb-4 text-center">{feature.icon}</div>
					<h3 class="text-xl font-semibold text-gray-900 mb-3 text-center">{feature.title}</h3>
					<p class="text-gray-600 text-center">{feature.description}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Quick Links Section -->
<section class="bg-white py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-16">
			<h2 class="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Akses Cepat</h2>
			<p class="text-xl text-gray-600">Temukan informasi yang Anda butuhkan dengan mudah</p>
		</div>
		
		<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
			{#each quickLinks as link}
				<a href={link.href} class="{link.color} text-white p-6 rounded-xl text-center hover:scale-105 transition-transform duration-200 shadow-lg">
					<div class="font-semibold text-lg">{link.name}</div>
				</a>
			{/each}
		</div>
	</div>
</section>

<!-- News Preview Section -->
<section class="bg-gray-50 py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="flex justify-between items-center mb-12">
			<div>
				<h2 class="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Info Terbaru</h2>
				<p class="text-xl text-gray-600">Berita dan pengumuman terkini dari PP KHA. WAHID HASYIM BANGIL</p>
			</div>
			<a href="/info" class="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
				Lihat Semua
			</a>
		</div>
		
		<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
			<article class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
				<div class="h-48 bg-emerald-100 flex items-center justify-center">
					<div class="text-6xl">📢</div>
				</div>
				<div class="p-6">
					<div class="text-sm text-emerald-600 font-semibold mb-2">PENGUMUMAN</div>
					<h3 class="text-xl font-bold text-gray-900 mb-3">Pembukaan PPDB Tahun Ajaran 2024/2025</h3>
					<p class="text-gray-600 mb-4">PP KHA. WAHID HASYIM BANGIL membuka pendaftaran santri baru untuk tahun ajaran mendatang. Daftar sekarang dan dapatkan potongan biaya...</p>
					<div class="text-sm text-gray-500">15 Januari 2024</div>
				</div>
			</article>
			
			<article class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
				<div class="h-48 bg-blue-100 flex items-center justify-center">
					<div class="text-6xl">🏆</div>
				</div>
				<div class="p-6">
					<div class="text-sm text-blue-600 font-semibold mb-2">PRESTASI</div>
					<h3 class="text-xl font-bold text-gray-900 mb-3">Juara 1 Lomba Tahfidz Tingkat Nasional</h3>
					<p class="text-gray-600 mb-4">Santri PP KHA. WAHID HASYIM BANGIL meraih juara pertama dalam lomba tahfidz Al-Qur'an tingkat nasional yang diselenggarakan di Jakarta...</p>
					<div class="text-sm text-gray-500">10 Januari 2024</div>
				</div>
			</article>
			
			<article class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
				<div class="h-48 bg-purple-100 flex items-center justify-center">
					<div class="text-6xl">📚</div>
				</div>
				<div class="p-6">
					<div class="text-sm text-purple-600 font-semibold mb-2">PROGRAM</div>
					<h3 class="text-xl font-bold text-gray-900 mb-3">Kajian Kitab Kuning Intensif</h3>
					<p class="text-gray-600 mb-4">Program kajian kitab kuning intensif dimulai bulan depan dengan menghadirkan ustadz dari berbagai pesantren ternama...</p>
					<div class="text-sm text-gray-500">8 Januari 2024</div>
				</div>
			</article>
		</div>
	</div>
</section>

</div>