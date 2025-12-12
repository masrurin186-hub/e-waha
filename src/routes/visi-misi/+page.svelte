<script>
	const visiMisi = {
		visi: "Visi pesantren adalah untuk mendidik moral ulama dan pemimpin bangsa, serta menjadi pusat transformasi ilmu pengetahuan dan pengembangan masyarakat.",
		misi: [
			"Pesantren ini menggabungkan pendidikan klasik (kitab salaf) dengan sistem persekolahan modern, menciptakan pendidikan yang terpadu."
		]
	};
	
	const tujuan = [
		{
			title: "Pembentukan Karakter Islami",
			description: "Menanamkan nilai-nilai Islam yang kuat dalam setiap aspek kehidupan santri",
			icon: "🕌",
			details: [
				"Pemahaman Al-Qur'an dan Hadits yang mendalam",
				"Praktik ibadah yang istiqomah dan berkualitas",
				"Akhlak mulia dalam pergaulan sehari-hari",
				"Kepedulian sosial dan kemanusiaan"
			]
		},
		{
			title: "Keunggulan Akademik",
			description: "Mengembangkan kemampuan intelektual dan prestasi akademik yang tinggi",
			icon: "📚",
			details: [
				"Penguasaan ilmu agama dan umum secara seimbang",
				"Kemampuan berbahasa Arab dan Inggris",
				"Keterampilan berpikir kritis dan analitis",
				"Prestasi dalam berbagai kompetisi akademik"
			]
		},
		{
			title: "Pengembangan Talenta",
			description: "Mengoptimalkan potensi dan bakat unik setiap santri",
			icon: "🎯",
			details: [
				"Program ekstrakurikuler yang beragam",
				"Bimbingan pengembangan minat dan bakat",
				"Pelatihan kepemimpinan dan organisasi",
				"Pengembangan keterampilan hidup (life skills)"
			]
		},
		{
			title: "Persiapan Masa Depan",
			description: "Mempersiapkan santri untuk menghadapi tantangan global",
			icon: "🌍",
			details: [
				"Orientasi perguruan tinggi dan karir",
				"Keterampilan teknologi dan digital",
				"Kemampuan adaptasi dan inovasi",
				"Jiwa kewirausahaan dan kemandirian"
			]
		}
	];
	
	const nilaiNilai = [
		{
			nama: "Tauhid",
			deskripsi: "Menanamkan keyakinan yang kuat kepada Allah SWT sebagai landasan hidup",
			warna: "bg-emerald-600"
		},
		{
			nama: "Ihsan",
			deskripsi: "Beribadah dan berbuat baik dengan penuh kesadaran dan keikhlasan",
			warna: "bg-blue-600"
		},
		{
			nama: "Ilmu",
			deskripsi: "Mengejar ilmu pengetahuan agama dan umum secara seimbang",
			warna: "bg-purple-600"
		},
		{
			nama: "Amal",
			deskripsi: "Mengamalkan ilmu dengan konsisten dalam kehidupan sehari-hari",
			warna: "bg-orange-600"
		},
		{
			nama: "Ukhuwah",
			deskripsi: "Membangun persaudaraan yang kuat berdasarkan nilai-nilai Islam",
			warna: "bg-red-600"
		},
		{
			nama: "Khidmah",
			deskripsi: "Melayani masyarakat dengan sepenuh hati untuk kemajuan umat",
			warna: "bg-teal-600"
		}
	];
	
	const strategi = [
		{
			judul: "Pendidikan Holistik",
			deskripsi: "Mengintegrasikan pendidikan spiritual, intelektual, emosional, dan fisik",
			poin: [
				"Kurikulum terpadu pesantren dan formal",
				"Pembelajaran berbasis karakter",
				"Aktivitas spiritual harian",
				"Program olahraga dan kesehatan"
			]
		},
		{
			judul: "Inovasi Pembelajaran",
			deskripsi: "Menerapkan metode pembelajaran modern yang efektif dan menyenangkan",
			poin: [
				"Teknologi dalam pembelajaran",
				"Metode pembelajaran aktif",
				"Sistem evaluasi komprehensif",
				"Program remedial dan pengayaan"
			]
		},
		{
			judul: "Kemitraan Strategis",
			deskripsi: "Membangun jejaring dengan berbagai pihak untuk mendukung pendidikan",
			poin: [
				"Kerjasama dengan perguruan tinggi",
				"Partnership dengan industri",
				"Jaringan alumni yang kuat",
				"Hubungan internasional"
			]
		}
	];
	
	const timPengasuhPengelola = {
		penasehat: [
			"Ny.Hj. Siti Aisyah Chiron Sjakur",
			"Ny. Hj. Cicik Mudawwaroh"
		],
		ketua_yayasan: "Ahmad Wildan, M.Pd.I",
		wakil: "Ahmad Rofiqi",
		sekretaris: "Ning Ririn Hurin'ain, S.Pd",
		bendahara: [
			"Ning Rohmatul Ummah",
			"Ning Naily Zulfatil Jannah,LC"
		],
		pembimbing_ma: "Ning Ririn Hurin'ain, S.Pd",
		pembimbing_mts: [
			"Ning Fatimah Syarifah, S.Pd",
			"Ning Naily Zulfatil Jannah,LC"
		]
	};
</script>

<svelte:head>
	<title>Visi & Misi - PP KHA. WAHID HASYIM BANGIL</title>
	<meta name="description" content="Visi, Misi, dan Tujuan PP KHA. WAHID HASYIM BANGIL dalam mengembangkan pendidikan Islam terpadu" />
</svelte:head>

<!-- Page Header -->
<section class="relative bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-20">
	<!-- Image -->
	<img src="/images/visimisi.webp" alt="Visi & Misi" class="absolute inset-0 object-cover w-full h-full opacity-25" />
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center">
			<h1 class="text-4xl sm:text-5xl font-bold mb-4">Visi & Misi</h1>
			<p class="text-xl text-emerald-100 max-w-2xl mx-auto">
				Mengenal arah dan tujuan PP KHA. WAHID HASYIM BANGIL dalam mencerdaskan anak bangsa
			</p>
		</div>
	</div>
</section>

<!-- Visi Section -->
<section class="bg-white py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<h2 class="text-3xl sm:text-4xl font-bold text-gray-900 mb-8">Visi PP KHA. WAHID HASYIM BANGIL</h2>
			<div class="max-w-4xl mx-auto">
				<div class="bg-emerald-50 p-8 rounded-2xl border-l-8 border-emerald-600">
					<p class="text-xl md:text-2xl text-gray-800 leading-relaxed font-medium italic">
						"{visiMisi.visi}"
					</p>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Misi Section -->
<section class="bg-white py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<h2 class="text-3xl sm:text-4xl font-bold text-gray-900 mb-8">Misi PP KHA. WAHID HASYIM BANGIL</h2>
			<div class="max-w-4xl mx-auto">
				<div class="bg-emerald-50 p-8 rounded-2xl border-l-8 border-emerald-600">
					<p class="text-xl md:text-2xl text-gray-800 leading-relaxed font-medium italic">
						"{visiMisi.misi}"
					</p>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Tujuan Section -->
<section class="bg-white py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-16">
			<h2 class="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Tujuan Pendidikan</h2>
			<p class="text-xl text-gray-600">Empat pilar utama pembentukan santri KHA. WAHID HASYIM BANGIL yang unggul</p>
		</div>
		
		<div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
			{#each tujuan as item}
				<div class="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
					<div class="text-center mb-6">
						<div class="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
							<span class="text-3xl">{item.icon}</span>
						</div>
						<h3 class="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
						<p class="text-gray-600 mb-6">{item.description}</p>
					</div>
					
					<ul class="space-y-3">
						{#each item.details as detail}
							<li class="flex items-start">
								<svg class="w-5 h-5 text-emerald-600 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
									<path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
								</svg>
								<span class="text-gray-700">{detail}</span>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Nilai-Nilai Section -->
<section class="bg-gray-900 py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-16">
			<h2 class="text-3xl sm:text-4xl font-bold text-white mb-4">Nilai-Nilai Inti</h2>
			<p class="text-xl text-gray-300">Fondasi karakter yang ditanamkan kepada setiap santri</p>
		</div>
		
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
			{#each nilaiNilai as nilai}
				<div class="text-center group hover:scale-105 transition-transform duration-300">
					<div class="{nilai.warna} w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-shadow">
						<span class="text-white font-bold text-2xl">{nilai.nama.charAt(0)}</span>
					</div>
					<h3 class="text-2xl font-bold text-white mb-4">{nilai.nama}</h3>
					<p class="text-gray-300 leading-relaxed">{nilai.deskripsi}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Strategi Section -->
<section class="bg-white py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-16">
			<h2 class="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Strategi Pencapaian</h2>
			<p class="text-xl text-gray-600">Pendekatan sistematis untuk mewujudkan visi dan misi</p>
		</div>
		
		<div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
			{#each strategi as item}
				<div class="bg-gradient-to-b from-emerald-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
					<h3 class="text-2xl font-bold text-gray-900 mb-4">{item.judul}</h3>
					<p class="text-gray-600 mb-6 leading-relaxed">{item.deskripsi}</p>
					
					<ul class="space-y-3">
						{#each item.poin as poin}
							<li class="flex items-start">
								<div class="w-2 h-2 bg-emerald-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
								<span class="text-gray-700">{poin}</span>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Call to Action -->
<section class="bg-gradient-to-r from-emerald-600 to-teal-600 py-16">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
		<h2 class="text-3xl font-bold text-white mb-4">Wujudkan Cita-Cita Bersama Kami</h2>
		<p class="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
			Bergabunglah dengan PP KHA. WAHID HASYIM BANGIL dan jadilah bagian dari generasi yang akan memimpin masa depan umat
		</p>
		<div class="flex flex-col sm:flex-row gap-4 justify-center">
			<a href="/ppdb" class="bg-white text-emerald-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors">
				Daftar Santri Baru
			</a>
			<a href="/identitas" class="border-2 border-white text-white hover:bg-white hover:text-emerald-600 px-8 py-3 rounded-lg font-semibold transition-colors">
				Pelajari Lebih Lanjut
			</a>
		</div>
	</div>
</section>