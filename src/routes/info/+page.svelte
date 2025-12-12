<script>
	import { onMount } from 'svelte';
	import articlesData from '$lib/articles.json';
	
	let articles = [];
	let loading = true;
	
	onMount(async () => {
		// Simulate loading delay
		setTimeout(() => {
			articles = articlesData;
			loading = false;
		}, 500);
	});
	
	function getKategoriColor(kategori) {
		const colors = {
			"Pengumuman": "bg-blue-100 text-blue-800",
			"Prestasi": "bg-yellow-100 text-yellow-800",
			"Fasilitas": "bg-green-100 text-green-800",
			"Program": "bg-purple-100 text-purple-800",
			"Sosial": "bg-red-100 text-red-800",
			"Kerjasama": "bg-indigo-100 text-indigo-800"
		};
		return colors[kategori] || "bg-gray-100 text-gray-800";
	}
</script>

<svelte:head>
	<title>Info Terbaru - PP KHA. WAHID HASYIM BANGIL</title>
	<meta name="description" content="Berita dan informasi terkini dari PP KHA. WAHID HASYIM BANGIL" />
</svelte:head>

<!-- Page Header -->
<section class="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center">
			<h1 class="text-4xl sm:text-5xl font-bold mb-4">Info Terbaru</h1>
			<p class="text-xl text-blue-100 max-w-2xl mx-auto">
				Berita, pengumuman, dan informasi terkini dari PP KHA. WAHID HASYIM BANGIL
			</p>
		</div>
	</div>
</section>

<!-- Loading State -->
{#if loading}
	<div class="flex justify-center items-center h-64">
		<div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
	</div>
{:else}
	<!-- Berita Utama -->
	<section class="bg-gray-50 py-20">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<!-- Berita Featured -->
			{#if articles.length > 0}
				<div class="mb-16">
					<div class="bg-white rounded-2xl shadow-xl overflow-hidden">
						<div class="grid grid-cols-1 lg:grid-cols-2">
							<div class="h-64 lg:h-auto {articles[0].gambar.startsWith('/images/') ? 'bg-white' : 'bg-gradient-to-br from-blue-100 to-purple-100'} flex items-center justify-center">
								{#if articles[0].gambar.startsWith('/images/')}
									<img 
										src={articles[0].gambar} 
										alt={articles[0].judul}
										class="h-full w-full object-cover"
									/>
								{:else}
									<div class="text-8xl">{articles[0].gambar}</div>
								{/if}
							</div>
							<div class="p-8 lg:p-12">
								<div class="flex items-center mb-4">
									<span class="{getKategoriColor(articles[0].kategori)} px-3 py-1 rounded-full text-sm font-semibold mr-4">
										{articles[0].kategori}
									</span>
									<span class="text-gray-500 text-sm">{new Date(articles[0].tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
								</div>
								<h2 class="text-3xl font-bold text-gray-900 mb-4">{articles[0].judul}</h2>
								<p class="text-gray-600 text-lg leading-relaxed mb-6">{articles[0].ringkasan}</p>
								<a href="/info/{articles[0].id}" class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors inline-flex items-center">
									Baca Selengkapnya
									<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
										<path fill-rule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clip-rule="evenodd" />
									</svg>
								</a>

							</div>
						</div>
					</div>
				</div>
				
				<!-- Grid Berita Lainnya -->
				<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{#each articles.slice(1) as berita}
						<article class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105">
							<div class="h-48 {berita.gambar.startsWith('/images/') ? 'bg-white' : 'bg-gradient-to-br from-blue-100 to-purple-100'} flex items-center justify-center">
								{#if berita.gambar.startsWith('/images/')}
									<img 
										src={berita.gambar} 
										alt={berita.judul}
										class="h-full w-full object-cover"
									/>
								{:else}
									<div class="text-6xl">{berita.gambar}</div>
								{/if}
							</div>
							<div class="p-6">
								<div class="flex items-center justify-between mb-3">
									<span class="{getKategoriColor(berita.kategori)} px-2 py-1 rounded-full text-xs font-semibold">
										{berita.kategori}
									</span>
									<span class="text-gray-500 text-xs">{new Date(berita.tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
								</div>
								<h3 class="text-lg font-bold text-gray-900 mb-3 line-clamp-2">{berita.judul}</h3>
								<p class="text-gray-600 text-sm mb-4 line-clamp-3">{berita.ringkasan}</p>
								<a href="/info/{berita.id}" class="text-blue-600 hover:text-blue-800 font-semibold text-sm transition-colors inline-flex items-center">
									Baca Selengkapnya →
								</a>

							</div>
						</article>
					{/each}
				</div>
			{:else}
				<div class="text-center py-12">
					<p class="text-gray-500">Tidak ada artikel tersedia saat ini.</p>
				</div>
			{/if}
		</div>
	</section>
{/if}
