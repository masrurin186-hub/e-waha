<script>
	import prestasiData from '$lib/data/prestasi.json';
	
	// Add defensive checks for data loading
	const prestasi = prestasiData?.prestasi || [];
	const prestasiTerbaru = prestasiData?.prestasiTerbaru || [];
	const statistikPrestasi = prestasiData?.statistikPrestasi || {};
	const kategoriPrestasi = prestasiData?.kategoriPrestasi || [];
	const prestasiGemilang = prestasiData?.prestasiGemilang || [];
	const alumniTeladan = Array.isArray(prestasiData?.alumniTeladan) ? prestasiData?.alumniTeladan : [];
	const prestasiTahunIni = prestasiData?.prestasiTahunIni || [];
	function getTingkatColor(tingkat) {
		const colors = {
			"Nasional": "bg-red-100 text-red-800",
			"Provinsi": "bg-orange-100 text-orange-800",
			"Regional": "bg-yellow-100 text-yellow-800",
			"Kabupaten": "bg-green-100 text-green-800"
		};
		return colors[tingkat] || "bg-gray-100 text-gray-800";
	}
	
	function getKategoriColor(kategori) {
		const colors = {
			"Tahfidz": "bg-emerald-100 text-emerald-800",
			"Akademik": "bg-blue-100 text-blue-800",
			"Bahasa": "bg-purple-100 text-purple-800",
			"Karya Tulis": "bg-indigo-100 text-indigo-800",
			"Seni Islam": "bg-pink-100 text-pink-800",
			"Olahraga": "bg-orange-100 text-orange-800"
		};
		return colors[kategori] || "bg-gray-100 text-gray-800";
	}
</script>

<svelte:head>
	<title>Prestasi Santri - PP KHA. WAHID HASYIM BANGIL</title>
	<meta name="description" content="Koleksi prestasi gemilang santri PP KHA. WAHID HASYIM BANGIL di berbagai bidang kompetisi" />
</svelte:head>

<!-- Page Header -->
<section class="bg-gradient-to-r from-yellow-500 to-red-500 text-white py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center">
			<h1 class="text-4xl sm:text-5xl font-bold mb-4">Prestasi Santri</h1>
			<p class="text-xl text-yellow-100 max-w-2xl mx-auto">
				Kebanggaan PP KHA. WAHID HASYIM BANGIL atas pencapaian gemilang santri di berbagai bidang kompetisi
			</p>
		</div>
	</div>
</section>

<!-- Statistik Prestasi -->
<section class="bg-white py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<h2 class="text-3xl font-bold text-gray-900 mb-4">Statistik Prestasi</h2>
			<p class="text-xl text-gray-600">Rekapitulasi prestasi santri 5 tahun terakhir</p>
		</div>
		
		<div class="grid grid-cols-2 md:grid-cols-5 gap-8">
			<div class="text-center">
				<div class="text-4xl font-bold text-red-600 mb-2">{statistikPrestasi.nasional}</div>
				<div class="text-gray-600">Tingkat Nasional</div>
			</div>
			<div class="text-center">
				<div class="text-4xl font-bold text-orange-600 mb-2">{statistikPrestasi.provinsi}</div>
				<div class="text-gray-600">Tingkat Provinsi</div>
			</div>
			<div class="text-center">
				<div class="text-4xl font-bold text-yellow-600 mb-2">{statistikPrestasi.regional}</div>
				<div class="text-gray-600">Tingkat Regional</div>
			</div>
			<div class="text-center">
				<div class="text-4xl font-bold text-green-600 mb-2">{statistikPrestasi.kabupaten}</div>
				<div class="text-gray-600">Tingkat Kabupaten</div>
			</div>
			<div class="text-center">
				<div class="text-4xl font-bold text-purple-600 mb-2">{statistikPrestasi.total}</div>
				<div class="text-gray-600">Total Prestasi</div>
			</div>
		</div>
	</div>
</section>

<!-- Kategori Prestasi -->
<section class="bg-gray-50 py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<h2 class="text-3xl font-bold text-gray-900 mb-4">Prestasi per Kategori</h2>
			<p class="text-xl text-gray-600">Distribusi prestasi berdasarkan bidang kompetisi</p>
		</div>
		
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
			{#each kategoriPrestasi as kategori}
				<div class="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow">
					<div class="text-4xl mb-4">{kategori.icon}</div>
					<h3 class="text-lg font-semibold text-gray-900 mb-2">{kategori.nama}</h3>
					<div class="text-3xl font-bold text-yellow-600 mb-2">{kategori.jumlah}</div>
					<div class="text-gray-600">Prestasi</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Prestasi Terbaru -->
<section class="bg-white py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-16">
			<h2 class="text-3xl font-bold text-gray-900 mb-4">Prestasi Terbaru</h2>
			<p class="text-xl text-gray-600">Pencapaian gemilang santri dalam 2 tahun terakhir</p>
		</div>
		
		<div class="space-y-6">
			{#each prestasiTerbaru as prestasi}
				<div class="bg-gradient-to-r from-yellow-50 to-red-50 border border-yellow-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
					<div class="grid grid-cols-1 lg:grid-cols-6 gap-6 items-center">
						<div class="lg:col-span-2">
							<div class="flex items-center mb-2">
								<span class="text-2xl mr-3">🏆</span>
								<span class="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-semibold">
									{prestasi.tahun}
								</span>
							</div>
							<h3 class="text-lg font-bold text-gray-900">{prestasi.nama}</h3>
							<p class="text-gray-600 text-sm">{prestasi.kelas}</p>
						</div>
						
						<div class="lg:col-span-2">
							<h4 class="font-semibold text-gray-900 mb-1">{prestasi.prestasi}</h4>
							<p class="text-gray-600 text-sm">{prestasi.penyelenggara}</p>
						</div>
						
						<div class="text-center">
							<span class="{getTingkatColor(prestasi.tingkat)} px-3 py-1 rounded-full text-sm font-semibold block mb-2">
								{prestasi.tingkat}
							</span>
							<span class="{getKategoriColor(prestasi.kategori)} px-2 py-1 rounded-full text-xs font-medium">
								{prestasi.kategori}
							</span>
						</div>
						
						<div>
							<div class="text-sm text-gray-600 mb-1">Hadiah:</div>
							<div class="font-medium text-gray-800">{prestasi.hadiah}</div>
						</div>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Prestasi Terbaru -->

<!-- Prestasi Institusi -->
<section class="bg-gray-50 py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<h2 class="text-3xl font-bold text-gray-900 mb-4">Prestasi Institusi</h2>
			<p class="text-xl text-gray-600">Penghargaan yang diterima PP KHA. WAHID HASYIM BANGIL</p>
		</div>
		
		<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
			{#each prestasiGemilang as prestasi}
				<div class="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow">
					<div class="text-6xl mb-6">🏅</div>
					<div class="text-2xl font-bold text-yellow-600 mb-2">{prestasi.tahun}</div>
					<h3 class="text-lg font-bold text-gray-900 mb-3">{prestasi.prestasi}</h3>
					<p class="text-gray-600 mb-2">{prestasi.pemberi}</p>
					<p class="text-sm text-gray-500">{prestasi.keterangan}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Prestasi -->
<section class="bg-gray-50 py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<h2 class="text-3xl font-bold text-gray-900 mb-4">Prestasi Akademik dan Lainnya</h2>
		</div>
		
		{#each prestasi as kategori}
			<div class="mb-12">
				<h3 class="text-2xl font-bold text-gray-900 mb-6 text-center">{kategori.kategori}</h3>
				<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
					{#each kategori.daftar as item}
						<div class="bg-white p-6 rounded-xl shadow-lg flex items-start">
							<div class="text-2xl mr-4">🏆</div>
							<p class="text-gray-700">{item}</p>
						</div>
					{/each}
				</div>
			</div>
		{/each}
	</div>
</section>
<!-- Alumni Teladan -->
<section class="bg-white py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<h2 class="text-3xl font-bold text-gray-900 mb-4">Alumni Teladan</h2>
			<p class="text-xl text-gray-600">Santri yang telah meraih kesuksesan di berbagai bidang</p>
		</div>
		
		<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
			{#each alumniTeladan as alumni}
				<div class="bg-gradient-to-b from-blue-50 to-indigo-50 p-6 rounded-xl shadow-lg text-center">
					<div class="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
						<span class="text-2xl">👨‍🎓</span>
					</div>
					<h3 class="text-lg font-bold text-gray-900 mb-2">{alumni?.nama || 'Nama tidak tersedia'}</h3>
					<div class="text-blue-600 font-medium mb-2">Angkatan {alumni?.angkatan || 'Tidak tersedia'}</div>
					<div class="text-gray-700 mb-3">{alumni?.profesi || 'Profesi tidak tersedia'}</div>
					<div class="text-sm text-gray-600 italic">{alumni?.pencapaian || 'Pencapaian tidak tersedia'}</div>
				</div>
			{:else}
				<div class="col-span-3 text-center py-8">
					<p class="text-gray-600">Belum ada data alumni teladan tersedia.</p>
				</div>
			{/each}
		</div>
	</div>
</section>


<!-- Call to Action -->
<section class="bg-gradient-to-r from-yellow-500 to-red-500 py-16">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
		<h2 class="text-3xl font-bold text-white mb-4">Raih Prestasi Bersama Kami</h2>
		<p class="text-xl text-yellow-100 mb-8 max-w-2xl mx-auto">
			Bergabunglah dengan PP KHA. WAHID HASYIM BANGIL dan wujudkan potensi terbaikmu untuk meraih prestasi gemilang
		</p>
		<div class="flex flex-col sm:flex-row gap-4 justify-center">
			<a href="/ppdb" class="bg-white text-red-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors">
				Daftar Sekarang
			</a>
			<a href="/santri" class="border-2 border-white text-white hover:bg-white hover:text-red-600 px-8 py-3 rounded-lg font-semibold transition-colors">
				Lihat Data Santri
			</a>
		</div>
	</div>
</section>