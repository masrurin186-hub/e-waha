<script>
	import { page } from '$app/stores';
	import { onMount } from 'svelte';
	import articlesData from '$lib/articles.json';
	
	let article = null;
	let loading = true;
	
	onMount(async () => {
		const id = +$page.params.id; // Convert to number
		article = articlesData.find(a => a.id === id) || null;
		loading = false;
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
	<title>{article?.judul ? article.judul : 'Artikel Tidak Ditemukan'} - PP KHA. WAHID HASYIM BANGIL</title>
	<meta name="description" content={article?.ringkasan || 'Artikel tidak ditemukan'} />
</svelte:head>

{#if loading}
	<div class="flex justify-center items-center h-64">
		<div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
	</div>
{:else}
	{#if article}
		<section class="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
			<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div class="text-center">
					<h1 class="text-4xl sm:text-5xl font-bold mb-4">{article.judul}</h1>
					<div class="flex items-center justify-center space-x-4 mb-6">
						<span class="{getKategoriColor(article.kategori)} px-3 py-1 rounded-full text-sm font-semibold">
							{article.kategori}
						</span>
						<span class="text-blue-100">
							{new Date(article.tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
						</span>
					</div>
				</div>
			</div>
		</section>
		
		<section class="py-16">
			<div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
				<div class="bg-white rounded-2xl shadow-xl overflow-hidden">
					<div class="h-64 md:h-96 {article.gambar.startsWith('/images/') ? 'bg-white' : 'bg-gradient-to-br from-blue-100 to-purple-100'} flex items-center justify-center">
						{#if article.gambar.startsWith('/images/')}
							<img 
								src={article.gambar} 
								alt={article.judul}
								class="h-full w-full object-cover"
							/>
						{:else}
							<div class="text-8xl">{article.gambar}</div>
						{/if}
					</div>
					<div class="p-8 md:p-12">
						<div class="prose prose-lg max-w-none">
							<p class="text-gray-700 leading-relaxed whitespace-pre-line">{article.konten}</p>
						</div>
						<div class="mt-12 pt-8 border-t border-gray-200">
							<a href="/info" class="inline-flex items-center text-blue-600 hover:text-blue-800 font-semibold">
								<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
									<path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clip-rule="evenodd" />
								</svg>
								Kembali ke Info Terbaru
							</a>
						</div>
					</div>
				</div>
			</div>
		</section>
	{:else}
		<section class="py-20">
			<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
				<h1 class="text-3xl font-bold text-gray-900 mb-4">Artikel Tidak Ditemukan</h1>
				<p class="text-gray-600 mb-8">Maaf, artikel yang Anda cari tidak ditemukan.</p>
				<a href="/info" class="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
					<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
						<path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clip-rule="evenodd" />
					</svg>
					Kembali ke Info Terbaru
				</a>
			</div>
		</section>
	{/if}
{/if}