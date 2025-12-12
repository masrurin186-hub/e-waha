<script>
	import kajianData from '$lib/data/kajian.json';
	
	// Add defensive checks for data loading
	const kajianRutin = kajianData?.kajianRutin || [];
	const kitabUtama = kajianData?.kitabUtama || [];
	const metodePembelajaran = kajianData?.metodePembelajaran || [];
	const programKhusus = kajianData?.programKhusus || [];

	function getTingkatColor(tingkat) {
		const colors = {
			"Dasar": "bg-green-100 text-green-800",
			"Menengah": "bg-yellow-100 text-yellow-800",
			"Lanjut": "bg-red-100 text-red-800",
			"Menengah-Lanjut": "bg-orange-100 text-orange-800",
			"Semua Tingkat": "bg-blue-100 text-blue-800",
			"Semua": "bg-purple-100 text-purple-800"
		};
		return colors[tingkat] || "bg-gray-100 text-gray-800";
	}
</script>

<svelte:head>
	<title>Kajian Kitab - PONDOK PESANTREN PUTRI KHA. WAHID HASYIM BANGIL</title>
	<meta name="description" content="Program kajian kitab kuning di PONDOK PESANTREN PUTRI KHA. WAHID HASYIM BANGIL (Est. 1972) dengan metode pembelajaran klasik" />
</svelte:head>

<!-- Page Header -->
<section class="bg-gradient-to-r from-amber-600 to-orange-600 text-white py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center">
			<h1 class="text-4xl sm:text-5xl font-bold mb-4">Kajian Kitab</h1>
			<div class="text-lg text-amber-200 mb-2">PONDOK PESANTREN PUTRI KHA. WAHID HASYIM BANGIL</div>
			<div class="text-sm text-amber-300 mb-4">Didirikan tahun 1972 oleh KH. M. Choiron Syakur</div>
			<p class="text-xl text-amber-100 max-w-2xl mx-auto">
				Program kajian kitab kuning dengan metode pembelajaran pesantren klasik yang telah terbukti
			</p>
		</div>
	</div>
</section>

<!-- Jadwal Kajian Rutin -->
<section class="bg-white py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-16">
			<h2 class="text-3xl font-bold text-gray-900 mb-4">Jadwal Kajian Rutin</h2>
			<p class="text-xl text-gray-600">Kajian kitab kuning yang diselenggarakan secara berkala</p>
		</div>
		
		<div class="space-y-6">
			{#each kajianRutin as kajian}
				<div class="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
					<div class="grid grid-cols-1 lg:grid-cols-4 gap-6 items-center">
						<div>
							<h3 class="text-xl font-bold text-gray-900 mb-2">{kajian.nama}</h3>
							<p class="text-amber-700 font-medium">{kajian.pengajar}</p>
						</div>
						
						<div>
							<div class="text-sm text-gray-600 mb-1">Waktu</div>
							<div class="font-semibold">{kajian.waktu}</div>
						</div>
						
						<div>
							<span class="{getTingkatColor(kajian.tingkat)} px-3 py-1 rounded-full text-sm font-semibold block text-center">
								{kajian.tingkat}
							</span>
							<div class="text-xs text-gray-600 mt-2 text-center">{kajian.peserta}</div>
						</div>
						
						<div>
							<p class="text-gray-700 text-sm">{kajian.deskripsi}</p>
						</div>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Kitab yang Dikaji -->
<section class="bg-gray-50 py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<h2 class="text-3xl font-bold text-gray-900 mb-4">Kitab yang Dikaji</h2>
			<p class="text-xl text-gray-600">Referensi utama dalam program kajian kitab kuning</p>
		</div>
		
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
			{#each kitabUtama as kitab}
				<div class="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow">
					<div class="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
						<span class="text-2xl">📖</span>
					</div>
					<h3 class="font-bold text-gray-900 mb-2">{kitab.nama}</h3>
					<div class="text-amber-600 font-medium text-sm mb-3">{kitab.bidang}</div>
					<span class="{getTingkatColor(kitab.tingkat)} px-2 py-1 rounded-full text-xs font-semibold">
						{kitab.tingkat}
					</span>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Metode Pembelajaran -->
<section class="bg-white py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<h2 class="text-3xl font-bold text-gray-900 mb-4">Metode Pembelajaran</h2>
			<p class="text-xl text-gray-600">Pendekatan pembelajaran pesantren yang telah teruji</p>
		</div>
		
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
			{#each metodePembelajaran as metode}
				<div class="text-center group">
					<div class="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-200 transition-colors">
						<span class="text-3xl">{metode.icon}</span>
					</div>
					<h3 class="text-xl font-bold text-gray-900 mb-3">{metode.metode}</h3>
					<p class="text-gray-600">{metode.deskripsi}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Program Khusus -->
<section class="bg-amber-50 py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<h2 class="text-3xl font-bold text-gray-900 mb-4">Program Khusus</h2>
			<p class="text-xl text-gray-600">Program intensif untuk pengembangan kemampuan khusus</p>
		</div>
		
		<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
			{#each programKhusus as program}
				<div class="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
					<div class="text-center mb-6">
						<div class="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
							<span class="text-2xl">⭐</span>
						</div>
						<h3 class="text-xl font-bold text-gray-900 mb-2">{program.nama}</h3>
						<div class="text-amber-600 font-semibold">{program.durasi}</div>
					</div>
					
					<div class="space-y-4">
						<div>
							<h4 class="font-semibold text-gray-900 mb-2">Target:</h4>
							<p class="text-gray-600 text-sm">{program.target}</p>
						</div>
						<div>
							<h4 class="font-semibold text-gray-900 mb-2">Peserta:</h4>
							<p class="text-gray-600 text-sm">{program.peserta}</p>
						</div>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Call to Action -->
<section class="bg-gradient-to-r from-amber-600 to-orange-600 py-16">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
		<h2 class="text-3xl font-bold text-white mb-4">Bergabunglah dalam Kajian Kitab</h2>
		<p class="text-xl text-amber-100 mb-8 max-w-2xl mx-auto">
			Dalami khazanah keilmuan Islam melalui kajian kitab kuning dengan metode pembelajaran klasik pesantren di PONDOK PESANTREN PUTRI KHA. WAHID HASYIM BANGIL
		</p>
		<div class="flex flex-col sm:flex-row gap-4 justify-center">
			<a href="/ppdb" class="bg-white text-amber-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors">
				Daftar Sekarang
			</a>
			<a href="/info" class="border-2 border-white text-white hover:bg-white hover:text-amber-600 px-8 py-3 rounded-lg font-semibold transition-colors">
				Info Selengkapnya
			</a>
		</div>
	</div>
</section>