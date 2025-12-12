<script>
	const identitas = {
		nama: "PONDOK PESANTREN PUTRI KHA. WAHID HASYIM BANGIL",
		nama_lengkap: "PONDOK PESANTREN PUTRI KHA. WAHID HASYIM BANGIL",
		tahun_berdiri: "1972",
		pendiri: "KH. M. Choiron Syakur",
		alamat: "Jl. Tongkol No.32, Sukalipuro, Dermo, Kec. Bangil, Pasuruan, Jawa Timur 67153",
		telepon: "0812-2220-8883",
		fax: "(021) 1234-5679",
		email: "info@ppwhbangil.id",
		website: "www.ppwhbangil.id",
		nspp: "510021234567",
		npsn: "20582049",
		no_pendirian_yayasan: "C-119.HT..03.01.TH.1997",
		no_pengesahan_pn_ln: "31-IX-2000",
		no_sk: "AHU-0000258.AH.01.05.2016",
		kapasitas_santri: "800-900 Santri",
		jenjang_pendidikan: [
			{
				nama: "MTs (SMP) KHA. Wahid Hasyim",
				alamat: "Jl. Tongkol No. 32 B Dermo, Bangil"
			},
			{
				nama: "MA (SMA/SMK) KHA. Wahid Hasyim",
				alamat: "Jl. Tongkol No. 32 B Dermo, Bangil"
			},
			{
				nama: "SD Islam KHA Wahid Hasyim",
				alamat: "Jl. Dr. Soetomo No. 17, Bangil"
			},
			{
				nama: "Pondok Pesantren Putri KHA Wahid Hasyim",
				alamat: "Jl. Tongkol No. 32 B, Dermo, Bangil"
			}
		],
		motto: "Madrasah tempat berprestasi menbangun jiwa yang mandiri serta berakhlak islami",
		motto_indonesia: "Madrasah tempat berprestasi menbangun jiwa yang mandiri serta berakhlak islami"
	};
	
	const sejarah = {
		latar_belakang: "Pesantren K.H.A. Wahid Hasyim Bangil didirikan pada tahun 1972 oleh KH. M. Choiron Syakur sebagai Lembaga Pendidikan Mu'alimat khusus putri, yang kemudian berkembang menjadi SMP K.H.A. Wahid Hasyim pada tahun 1974 dan MTs. K.H.A. Wahid Hasyim pada tahun 1983, serta juga mengelola unit pendidikan lain seperti TK, MA, dan SMK. Pesantren ini awalnya fokus pada pembinaan remaja putri untuk pernikahan, namun seiring waktu berinovasi dengan menambahkan program tahfidz Al-Qur'an, dan berbagai keterampilan keputrian seperti tata boga dan tata rias.",
		perkembangan: [
			{
				tahun: "1972",
				peristiwa: "Pendirian Pesantren K.H.A. Wahid Hasyim Bangil dengan nama Lembaga Pendidikan Mu'alimat khusus putri oleh KH. M. Choiron Syakur. Fokus awal pada pembinaan remaja putri dalam persiapan pernikahan dengan materi Al-Qur'an, Maulid Diba', dan Fiqhun Nisa'."
			},
			{
				tahun: "1974",
				peristiwa: "Lembaga Pendidikan Mu'alimat diubah menjadi SMP K.H.A. Wahid Hasyim karena pendidikan Mu'alimat dianggap memiliki masa studi yang panjang."
			},
			{
				tahun: "1983",
				peristiwa: "MTs. K.H.A. Wahid Hasyim secara resmi berdiri dan berlokasi di Jl. Dr. Sutomo, Sukalipuro."
			},
			{
				tahun: "Program Tahfidz",
				peristiwa: "Ning Ririn Hurin Ain membuka program Tahfidz Al-Qur'an untuk santri putri, yang kemudian mendorong pendirian asrama baru."
			},
			{
				tahun: "Program Keterampilan",
				peristiwa: "Penambahan ekstrakurikuler wajib seperti tata boga, kerajinan pembuatan mahar, dan merias untuk membekali santri dengan keterampilan praktis."
			},
			{
				tahun: "Pengembangan Unit",
				peristiwa: "Pesantren berkembang dengan satuan pendidikan mulai dari Playgroup, TK, Madin, MTs, MA, dan SMK."
			}
		]
	};
	
	const fasilitas = [
		{
			nama: "Mushola Utama",
			deskripsi: "Mushola berkapasitas 800+ jamaah dengan arsitektur Islami modern",
			icon: "🕌"
		},
		{
			nama: "Mushola Tamu",
			deskripsi: "Mushola berkapasitas 30+ jamaah untuk tamu undangan",
			icon: "🕌"
		},
		{
			nama: "Mushola Bunyai",
			deskripsi: "Mushola berkapasitas 50+ jamaah untuk kegiatan khusus",
			icon: "🕌"
		},
		{
			nama: "Asrama Santri",
			deskripsi: "Asrama putra dan putri terpisah dengan fasilitas lengkap dan nyaman",
			icon: "🏠"
		},
		{
			nama: "Ruang Kelas Modern",
			deskripsi: "30 ruang kelas yang nyaman dan memiliki beberapa fasilitas",
			icon: "🏫"
		},
		{
			nama: "Perpustakaan",
			deskripsi: "Perpustakaan dengan banyak macam buku pengetahuan baik kitab maupun buku pengetahuan lain",
			icon: "📚"
		},
		{
			nama: "Laboratorium",
			deskripsi: "Lab IPA, Komputer, dan Bahasa dengan peralatan modern",
			icon: "🔬"
		},
		{
			nama: "Pos kesehatan pesantren",
			deskripsi: "Fasilitas kesehatan 24 jam dengan dokter dan perawat",
			icon: "🏥"
		},
		{
			nama: "Koperasi pesantren",
			deskripsi: "Menyediakan beberapa keperluan santri dan makanan dan beberapa barang",
			icon: "🛒"
		},
		{
			nama: "Auditorium terbuka",
			deskripsi: "Auditorium ini digunakan santri untuk acara-acara penting, acara rutinan hari Kamis, dan digunakan untuk kegiatan olahraga dan lain-lain",
			icon: "🏛️"
		},
		{
			nama: "Kantin Sehat",
			deskripsi: "Menyediakan makanan halal, bergizi, dan higienis",
			icon: "🍽️"
		}
	];
</script>

<svelte:head>
	<title>Identitas Pesantren - PONDOK PESANTREN PUTRI KHA. WAHID HASYIM BANGIL</title>
	<meta name="description" content="Profil lengkap dan identitas PONDOK PESANTREN PUTRI KHA. WAHID HASYIM BANGIL - sejarah, fasilitas, dan informasi institusi" />
</svelte:head>

<!-- Page Header -->
<section class="relative text-white py-20">
	<div class="absolute inset-0 w-full bg-green-500/10 h-200px">
		<div class="absolute inset-0 bg-green-500/20 h-200px"></div>
		<img src="/assets/upacara.jpg" alt="" class="w-full h-full object-cover">
	</div>
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
		<div class="text-center">
			<h1 class="text-4xl sm:text-5xl font-bold mb-4">Identitas Pesantren</h1>
			<p class="text-xl text-emerald-100 max-w-2xl mx-auto">
				Mengenal lebih dekat profil dan sejarah PONDOK PESANTREN PUTRI KHA. WAHID HASYIM BANGIL
			</p>
		</div>
	</div>
</section>

<!-- Identitas Umum -->
<section class="bg-white py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
			<div>
				<h2 class="text-3xl font-bold text-gray-900 mb-8">Profil Pesantren</h2>
				<div class="space-y-6">
					<div class="flex items-start">
						<div class="w-4 h-4 bg-emerald-500 rounded-full mt-2 mr-4 flex-shrink-0"></div>
						<div>
							<h3 class="font-semibold text-gray-900 mb-1">Nama Lengkap</h3>
							<p class="text-gray-600">{identitas.nama_lengkap}</p>
						</div>
					</div>
					
					<div class="flex items-start">
						<div class="w-4 h-4 bg-emerald-500 rounded-full mt-2 mr-4 flex-shrink-0"></div>
						<div>
							<h3 class="font-semibold text-gray-900 mb-1">Tahun Berdiri</h3>
							<p class="text-gray-600">{identitas.tahun_berdiri}</p>
						</div>
					</div>
					
					<div class="flex items-start">
						<div class="w-4 h-4 bg-emerald-500 rounded-full mt-2 mr-4 flex-shrink-0"></div>
						<div>
							<h3 class="font-semibold text-gray-900 mb-1">Pendiri</h3>
							<p class="text-gray-600">{identitas.pendiri}</p>
						</div>
					</div>
					
					<div class="flex items-start">
						<div class="w-4 h-4 bg-emerald-500 rounded-full mt-2 mr-4 flex-shrink-0"></div>
						<div>
							<h3 class="font-semibold text-gray-900 mb-1">Alamat Pesantren</h3>
							<p class="text-gray-600">{identitas.alamat}</p>
						</div>
					</div>
					
					<div class="flex items-start">
						<div class="w-4 h-4 bg-emerald-500 rounded-full mt-2 mr-4 flex-shrink-0"></div>
						<div>
							<h3 class="font-semibold text-gray-900 mb-1">No. Pendirian Yayasan</h3>
							<p class="text-gray-600">{identitas.no_pendirian_yayasan}</p>
						</div>
					</div>
					
					<div class="flex items-start">
						<div class="w-4 h-4 bg-emerald-500 rounded-full mt-2 mr-4 flex-shrink-0"></div>
						<div>
							<h3 class="font-semibold text-gray-900 mb-1">No. Pengesahan PN LN</h3>
							<p class="text-gray-600">{identitas.no_pengesahan_pn_ln}</p>
						</div>
					</div>
					
					<div class="flex items-start">
						<div class="w-4 h-4 bg-emerald-500 rounded-full mt-2 mr-4 flex-shrink-0"></div>
						<div>
							<h3 class="font-semibold text-gray-900 mb-1">No. SK</h3>
							<p class="text-gray-600">{identitas.no_sk}</p>
						</div>
					</div>
					
					<div class="flex items-start">
						<div class="w-4 h-4 bg-emerald-500 rounded-full mt-2 mr-4 flex-shrink-0"></div>
						<div>
							<h3 class="font-semibold text-gray-900 mb-1">NPSN</h3>
							<p class="text-gray-600">{identitas.npsn}</p>
						</div>
					</div>
					
					<div class="flex items-start">
						<div class="w-4 h-4 bg-emerald-500 rounded-full mt-2 mr-4 flex-shrink-0"></div>
						<div>
							<h3 class="font-semibold text-gray-900 mb-1">Kapasitas Santri</h3>
							<p class="text-gray-600">{identitas.kapasitas_santri}</p>
						</div>
					</div>
				</div>
				
				<div class="mt-8 p-6 bg-emerald-50 rounded-lg">
					<h4 class="font-semibold text-emerald-800 mb-2">Motto Pesantren</h4>
					<p class="text-emerald-700 font-medium text-lg">"{identitas.motto}"</p>
					<p class="text-emerald-600 text-sm mt-1">({identitas.motto_indonesia})</p>
				</div>
			</div>
			
			<div class="bg-gray-50 p-8 rounded-2xl">
				<h3 class="text-2xl font-bold text-gray-900 mb-6">Informasi Kontak</h3>
				<div class="space-y-4">
					<div class="flex items-center">
						<svg class="w-5 h-5 text-emerald-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
						</svg>
						<span class="text-gray-700">{identitas.alamat}</span>
					</div>
					
					<div class="flex items-center">
						<svg class="w-5 h-5 text-emerald-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
						</svg>
						<span class="text-gray-700">{identitas.telepon}</span>
					</div>
					
					<div class="flex items-center">
						<svg class="w-5 h-5 text-emerald-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
						</svg>
						<span class="text-gray-700">{identitas.email}</span>
					</div>
					
					<div class="flex items-center">
						<svg class="w-5 h-5 text-emerald-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9m0 9c-5 0-9-4-9-9s4-9 9-9"></path>
						</svg>
						<span class="text-gray-700">{identitas.website}</span>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Jenjang Pendidikan -->
<section class="bg-gray-50 py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<h2 class="text-3xl font-bold text-gray-900 mb-4">Jenjang Pendidikan</h2>
			<p class="text-xl text-gray-600">Program pendidikan yang tersedia di PONDOK PESANTREN PUTRI KHA. WAHID HASYIM BANGIL</p>
		</div>
		
		<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
			{#each identitas.jenjang_pendidikan as lembaga}
				<div class="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
					<div class="flex items-start">
						<div class="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
							<span class="text-xl">🎓</span>
						</div>
						<div class="flex-1">
							<h3 class="text-lg font-semibold text-gray-900 mb-2">{lembaga.nama}</h3>
							<div class="flex items-start">
								<svg class="w-4 h-4 text-emerald-600 mt-1 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
								</svg>
								<span class="text-gray-600 text-sm">{lembaga.alamat}</span>
							</div>
						</div>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Sejarah -->
<section class="bg-white py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<h2 class="text-3xl font-bold text-gray-900 mb-4">Sejarah Pesantren</h2>
			<p class="text-xl text-gray-600 max-w-3xl mx-auto">{sejarah.latar_belakang}</p>
		</div>
		
		<div class="relative">
			<!-- Timeline line -->
			<div class="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-emerald-200"></div>
			
			<div class="space-y-12">
				{#each sejarah.perkembangan as item, index}
					<div class="relative flex items-center {index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}">
						<div class="w-1/2 {index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}">
							<div class="bg-white p-6 rounded-xl shadow-lg">
								<div class="text-2xl font-bold text-emerald-600 mb-2">{item.tahun}</div>
								<p class="text-gray-700">{item.peristiwa}</p>
							</div>
						</div>
						
						<!-- Timeline dot -->
						<div class="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-emerald-600 rounded-full border-4 border-white shadow-lg"></div>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>

<!-- Fasilitas -->
<section class="bg-gray-50 py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<h2 class="text-3xl font-bold text-gray-900 mb-4">Fasilitas Pesantren</h2>
			<p class="text-xl text-gray-600">Sarana dan prasarana penunjang pendidikan berkualitas</p>
		</div>
		
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
			{#each fasilitas as item}
				<div class="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
					<div class="text-4xl mb-4 text-center">{item.icon}</div>
					<h3 class="text-lg font-semibold text-gray-900 mb-3 text-center">{item.nama}</h3>
					<p class="text-gray-600 text-center text-sm">{item.deskripsi}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Call to Action -->
<section class="bg-emerald-600 py-16">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
		<h2 class="text-3xl font-bold text-white mb-4">Bergabunglah dengan Keluarga Besar PONDOK PESANTREN PUTRI KHA. WAHID HASYIM BANGIL</h2>
		<p class="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
			Daftarkan putra-putri Anda untuk mendapatkan pendidikan Islam terpadu berkualitas tinggi
		</p>
		<div class="flex flex-col sm:flex-row gap-4 justify-center">
			<a href="/ppdb" class="bg-white text-emerald-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors">
				Daftar Sekarang
			</a>
			<a href="/info" class="border-2 border-white text-white hover:bg-white hover:text-emerald-600 px-8 py-3 rounded-lg font-semibold transition-colors">
				Info Selengkapnya
			</a>
		</div>
	</div>
</section>