<script>
	import santriData from '$lib/data/santri.json';
	
	// Load data from JSON
	const statistikSantri = santriData.statistikSantri;
	const dataPerkembangan = santriData.dataPerkembangan;
	const asalDaerah = santriData.asalDaerah;
	const prestasiTahunIni = santriData.prestasiTahunIni;
	const programUnggulan = santriData.programUnggulan;
</script>

<svelte:head>
	<title>Data Santri - PP KHA. WAHID HASYIM BANGIL</title>
	<meta name="description" content="Statistik dan data lengkap santri PP KHA. WAHID HASYIM BANGIL" />
</svelte:head>

<!-- Page Header -->
<section class="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center">
			<h1 class="text-4xl sm:text-5xl font-bold mb-4">Data Santri</h1>
			<p class="text-xl text-purple-100 max-w-2xl mx-auto">
				Statistik dan informasi lengkap tentang santri PP KHA. WAHID HASYIM BANGIL
			</p>
		</div>
	</div>
</section>

<!-- Statistik Umum -->
<section class="bg-white py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<h2 class="text-3xl font-bold text-gray-900 mb-4">Statistik Santri Aktif</h2>
			<p class="text-xl text-gray-600">Tahun Ajaran 2024/2025</p>
		</div>
		
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
			<div class="text-center">
				<div class="text-4xl font-bold text-purple-600 mb-2">{statistikSantri.total}</div>
				<div class="text-gray-600">Total Santri</div>
			</div>
			<div class="text-center">
				<div class="text-4xl font-bold text-orange-600 mb-2">{statistikSantri.mts}</div>
				<div class="text-gray-600">MTs</div>
			</div>
			<div class="text-center">
				<div class="text-4xl font-bold text-red-600 mb-2">{statistikSantri.ma}</div>
				<div class="text-gray-600">MA</div>
			</div>
		</div>
	</div>
</section>

<!-- Perkembangan Jumlah Santri -->
<section class="bg-gray-50 py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<h2 class="text-3xl font-bold text-gray-900 mb-4">Perkembangan Jumlah Santri</h2>
			<p class="text-xl text-gray-600">Grafik pertumbuhan santri 5 tahun terakhir</p>
		</div>
		
		<div class="bg-white p-8 rounded-xl shadow-lg">
			<div class="grid grid-cols-5 gap-8 items-end h-64">
				{#each dataPerkembangan as data}
					<div class="text-center">
						<div class="bg-gradient-to-t from-purple-600 to-blue-600 rounded-t-lg mb-4" style="height: {(data.jumlah / 1250) * 200}px;"></div>
						<div class="font-bold text-gray-900">{data.jumlah}</div>
						<div class="text-gray-600">{data.tahun}</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>

<!-- Asal Daerah -->
<section class="bg-white py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<h2 class="text-3xl font-bold text-gray-900 mb-4">Sebaran Asal Daerah</h2>
			<p class="text-xl text-gray-600">Distribusi santri berdasarkan daerah asal</p>
		</div>
		
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
			{#each asalDaerah as daerah}
				<div class="bg-gradient-to-b from-blue-50 to-purple-50 p-6 rounded-xl shadow-lg text-center">
					<div class="text-3xl font-bold text-purple-600 mb-2">{daerah.jumlah}</div>
					<div class="text-lg font-semibold text-gray-900 mb-1">{daerah.daerah}</div>
					<div class="text-purple-500 font-medium">{daerah.persentase}</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Program Unggulan -->
<section class="bg-gray-50 py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<h2 class="text-3xl font-bold text-gray-900 mb-4">Program Unggulan</h2>
			<p class="text-xl text-gray-600">Program khusus pengembangan kemampuan santri</p>
		</div>
		
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
			{#each programUnggulan as program}
				<div class="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
					<div class="text-center mb-4">
						<div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
							<span class="text-2xl">📚</span>
						</div>
						<h3 class="text-lg font-semibold text-gray-900 mb-2">{program.nama}</h3>
					</div>
					<div class="space-y-2">
						<div class="flex justify-between">
							<span class="text-gray-600">Peserta:</span>
							<span class="font-semibold">{program.peserta}</span>
						</div>
						<div class="flex justify-between">
							<span class="text-gray-600">Target:</span>
							<span class="font-semibold text-purple-600">{program.target}</span>
						</div>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Call to Action -->
<section class="bg-gradient-to-r from-purple-600 to-blue-600 py-16">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
		<h2 class="text-3xl font-bold text-white mb-4">Bergabunglah dengan Keluarga Santri KHA. WAHID HASYIM BANGIL</h2>
		<p class="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
			Jadilah bagian dari komunitas santri berprestasi dan berkualitas di PP KHA. WAHID HASYIM BANGIL
		</p>
		<div class="flex flex-col sm:flex-row gap-4 justify-center">
			<a href="/ppdb" class="bg-white text-purple-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors">
				Daftar Sekarang
			</a>
			<a href="/prestasi" class="border-2 border-white text-white hover:bg-white hover:text-purple-600 px-8 py-3 rounded-lg font-semibold transition-colors">
				Lihat Prestasi
			</a>
		</div>
	</div>
</section>