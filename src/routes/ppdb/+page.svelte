<script>
	const syaratUmum = [
		"Beragama Islam dan berkomitmen menjalankan ajaran Islam",
		"Sehat jasmani dan rohani (surat keterangan dokter)",
		"Berkelakuan baik (surat keterangan dari sekolah asal)",
		"Mengisi formulir pendaftaran dengan lengkap dan benar",
		"Menyerahkan berkas persyaratan sesuai ketentuan",
		"Mengikuti seluruh rangkaian tes seleksi",
		"Bersedia mengikuti peraturan dan tata tertib pesantren"
	];
	
	const berkasPersyaratan = [
		"Fotokopi Akta Kelahiran (2 lembar)",
		"Fotokopi Kartu Keluarga (2 lembar)",
		"Fotokopi KTP Orang Tua/Wali (2 lembar)",
		"Pas foto terbaru 3x4 (6 lembar)",
		"Surat keterangan sehat dari dokter",
		"Surat keterangan berkelakuan baik dari sekolah",
		"Fotokopi ijazah/SKHUN terakhir (2 lembar)",
		"Surat pernyataan kesanggupan dari orang tua/wali"
	];
	
	const jadwalPendaftaran = [
		{ periode: "Gelombang 1", tanggal: "1 Januari - 31 Maret 2024", keterangan: "Potongan biaya 15%" },
		{ periode: "Gelombang 2", tanggal: "1 April - 31 Mei 2024", keterangan: "Potongan biaya 10%" },
		{ periode: "Gelombang 3", tanggal: "1 Juni - 31 Juli 2024", keterangan: "Potongan biaya 5%" }
	];
	
	const prosedurPendaftaran = [
		{ step: 1, judul: "Pengambilan Formulir", deskripsi: "Ambil formulir di kantor pesantren atau download online" },
		{ step: 2, judul: "Pengisian Formulir", deskripsi: "Isi formulir dengan lengkap dan jelas" },
		{ step: 3, judul: "Penyerahan Berkas", deskripsi: "Serahkan formulir dan berkas persyaratan" },
		{ step: 4, judul: "Pembayaran Pendaftaran", deskripsi: "Bayar biaya pendaftaran Rp 250.000" },
		{ step: 5, judul: "Tes Seleksi", deskripsi: "Mengikuti tes akademik, baca Al-Qur'an, dan wawancara" },
		{ step: 6, judul: "Pengumuman", deskripsi: "Pengumuman hasil seleksi via website dan papan pengumuman" },
		{ step: 7, judul: "Daftar Ulang", deskripsi: "Daftar ulang bagi yang diterima dengan melengkapi pembayaran" }
	];
	
	const tesSeleksi = [
		{ jenis: "Tes Akademik", deskripsi: "Matematika, Bahasa Indonesia, IPA, dan Pengetahuan Umum" },
		{ jenis: "Tes Baca Al-Qur'an", deskripsi: "Kemampuan membaca Al-Qur'an dengan tajwid yang benar" },
		{ jenis: "Tes Hafalan", deskripsi: "Hafalan surat-surat pendek dan doa sehari-hari" },
		{ jenis: "Wawancara", deskripsi: "Wawancara calon santri dan orang tua/wali" }
	];
	
	const kontakPendaftaran = {
		alamat: "Jl. Tongkol No.32, Sukalipuro, Dermo, Kec. Bangil, Pasuruan, Jawa Timur 67153",
		telepon: "0812-2220-8883",
		whatsapp: "0812-3456-7890",
		email: "ppdb@ppwhbangil.id",
		jam_operasional: "Senin - Sabtu: 08:00 - 16:00 WIB"
	};
	
	const biayaPendidikan = {
		mts: {
			nama: "Madrasah Tsanawiyah (MTs)",
			biaya_masuk: 9500000,
			spp_bulan: 750000,
			makan: 450000,
			asrama: 350000,
			seragam: 900000,
			kegiatan: 250000
		},
		ma: {
			nama: "Madrasah Aliyah (MA)",
			biaya_masuk: 10500000,
			spp_bulan: 850000,
			makan: 500000,
			asrama: 400000,
			seragam: 1000000,
			kegiatan: 300000
		}
	};
	
	// Pre-calculate totals to avoid complex expressions in template
	$: mtsTotalBulanan = biayaPendidikan.mts.spp_bulan + biayaPendidikan.mts.makan + biayaPendidikan.mts.asrama + biayaPendidikan.mts.kegiatan;
	$: maTotalBulanan = biayaPendidikan.ma.spp_bulan + biayaPendidikan.ma.makan + biayaPendidikan.ma.asrama + biayaPendidikan.ma.kegiatan;
</script>

<svelte:head>
	<title>PPDB - Penerimaan Peserta Didik Baru | PP KHA. WAHID HASYIM BANGIL</title>
	<meta name="description" content="Informasi lengkap pendaftaran santri baru PP KHA. WAHID HASYIM BANGIL tahun ajaran 2024/2025" />
</svelte:head>

<!-- Page Header -->
<section class="bg-gradient-to-r from-blue-600 to-emerald-600 text-white py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center">
			<h1 class="text-4xl sm:text-5xl font-bold mb-4">PPDB 2024/2025</h1>
			<p class="text-xl text-blue-100 mb-6">Penerimaan Peserta Didik Baru</p>
			<p class="text-lg text-blue-200 max-w-2xl mx-auto">
				Bergabunglah dengan keluarga besar PP KHA. WAHID HASYIM BANGIL dan wujudkan impian menjadi generasi Qur'ani yang berakhlak mulia
			</p>
		</div>
	</div>
</section>

<!-- Jadwal Pendaftaran -->
<section class="bg-white py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<h2 class="text-3xl font-bold text-gray-900 mb-4">Jadwal Pendaftaran</h2>
			<p class="text-xl text-gray-600">Daftar sekarang dan dapatkan potongan biaya pendidikan</p>
		</div>
		
		<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
			{#each jadwalPendaftaran as jadwal}
				<div class="bg-gradient-to-b from-blue-50 to-emerald-50 p-8 rounded-xl shadow-lg text-center border-2 border-blue-100">
					<h3 class="text-2xl font-bold text-blue-600 mb-4">{jadwal.periode}</h3>
					<p class="text-gray-700 mb-4">{jadwal.tanggal}</p>
					<div class="bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-semibold">
						{jadwal.keterangan}
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Syarat dan Berkas -->
<section class="bg-gray-50 py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
			<div>
				<h2 class="text-3xl font-bold text-gray-900 mb-8">Syarat Umum</h2>
				<ul class="space-y-4">
					{#each syaratUmum as syarat}
						<li class="flex items-start">
							<svg class="w-5 h-5 text-emerald-600 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
								<path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
							</svg>
							<span class="text-gray-700">{syarat}</span>
						</li>
					{/each}
				</ul>
			</div>
			
			<div>
				<h2 class="text-3xl font-bold text-gray-900 mb-8">Berkas Persyaratan</h2>
				<ul class="space-y-4">
					{#each berkasPersyaratan as berkas}
						<li class="flex items-start">
							<svg class="w-5 h-5 text-blue-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
							</svg>
							<span class="text-gray-700">{berkas}</span>
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</div>
</section>

<!-- Prosedur Pendaftaran -->
<section class="bg-white py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-16">
			<h2 class="text-3xl font-bold text-gray-900 mb-4">Prosedur Pendaftaran</h2>
			<p class="text-xl text-gray-600">7 langkah mudah untuk menjadi santri PP KHA. WAHID HASYIM BANGIL</p>
		</div>
		
		<div class="space-y-8">
			{#each prosedurPendaftaran as prosedur}
				<div class="flex items-center bg-gradient-to-r from-blue-50 to-emerald-50 p-6 rounded-xl shadow-md">
					<div class="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mr-6 flex-shrink-0">
						{prosedur.step}
					</div>
					<div class="flex-1">
						<h3 class="text-xl font-semibold text-gray-900 mb-2">{prosedur.judul}</h3>
						<p class="text-gray-600">{prosedur.deskripsi}</p>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Tes Seleksi -->
<section class="bg-gray-50 py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<h2 class="text-3xl font-bold text-gray-900 mb-4">Tes Seleksi</h2>
			<p class="text-xl text-gray-600">Jenis tes yang akan diikuti calon santri</p>
		</div>
		
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
			{#each tesSeleksi as tes}
				<div class="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow">
					<div class="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
						<span class="text-2xl">📝</span>
					</div>
					<h3 class="text-lg font-semibold text-gray-900 mb-3">{tes.jenis}</h3>
					<p class="text-gray-600 text-sm">{tes.deskripsi}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Biaya Pendidikan -->
<section class="bg-white py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<h2 class="text-3xl font-bold text-gray-900 mb-4">Biaya Pendidikan</h2>
			<p class="text-xl text-gray-600">Rincian biaya pendidikan untuk tingkat MTs dan MA</p>
		</div>
		
		<div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
			<!-- MTs Card -->
			<div class="bg-gradient-to-br from-blue-50 to-emerald-50 p-8 rounded-xl shadow-lg border border-blue-100">
				<h3 class="text-2xl font-bold text-center text-blue-600 mb-6">{biayaPendidikan.mts.nama}</h3>
				<ul class="space-y-4">
					<li class="flex justify-between items-center pb-2 border-b border-gray-200">
						<span class="font-medium">Biaya Masuk</span>
						<span class="font-semibold">Rp {biayaPendidikan.mts.biaya_masuk.toLocaleString()}</span>
					</li>
					<li class="flex justify-between items-center pb-2 border-b border-gray-200">
						<span class="font-medium">SPP Bulanan</span>
						<span class="font-semibold">Rp {biayaPendidikan.mts.spp_bulan.toLocaleString()}</span>
					</li>
					<li class="flex justify-between items-center pb-2 border-b border-gray-200">
						<span class="font-medium">Uang Makan</span>
						<span class="font-semibold">Rp {biayaPendidikan.mts.makan.toLocaleString()}</span>
					</li>
					<li class="flex justify-between items-center pb-2 border-b border-gray-200">
						<span class="font-medium">Asrama</span>
						<span class="font-semibold">Rp {biayaPendidikan.mts.asrama.toLocaleString()}</span>
					</li>
					<li class="flex justify-between items-center pb-2 border-b border-gray-200">
						<span class="font-medium">Seragam</span>
						<span class="font-semibold">Rp {biayaPendidikan.mts.seragam.toLocaleString()}</span>
					</li>
					<li class="flex justify-between items-center pb-2 border-b border-gray-200">
						<span class="font-medium">Kegiatan</span>
						<span class="font-semibold">Rp {biayaPendidikan.mts.kegiatan.toLocaleString()}</span>
					</li>
				</ul>
				<div class="mt-6 pt-4 border-t border-gray-300 flex justify-between items-center font-bold text-lg">
					<span>Total Per Bulan:</span>
					<span class="text-blue-600">Rp {mtsTotalBulanan.toLocaleString()}</span>
				</div>
			</div>
			
			<!-- MA Card -->
			<div class="bg-gradient-to-br from-blue-50 to-emerald-50 p-8 rounded-xl shadow-lg border border-blue-100">
				<h3 class="text-2xl font-bold text-center text-emerald-600 mb-6">{biayaPendidikan.ma.nama}</h3>
				<ul class="space-y-4">
					<li class="flex justify-between items-center pb-2 border-b border-gray-200">
						<span class="font-medium">Biaya Masuk</span>
						<span class="font-semibold">Rp {biayaPendidikan.ma.biaya_masuk.toLocaleString()}</span>
					</li>
					<li class="flex justify-between items-center pb-2 border-b border-gray-200">
						<span class="font-medium">SPP Bulanan</span>
						<span class="font-semibold">Rp {biayaPendidikan.ma.spp_bulan.toLocaleString()}</span>
					</li>
					<li class="flex justify-between items-center pb-2 border-b border-gray-200">
						<span class="font-medium">Uang Makan</span>
						<span class="font-semibold">Rp {biayaPendidikan.ma.makan.toLocaleString()}</span>
					</li>
					<li class="flex justify-between items-center pb-2 border-b border-gray-200">
						<span class="font-medium">Asrama</span>
						<span class="font-semibold">Rp {biayaPendidikan.ma.asrama.toLocaleString()}</span>
					</li>
					<li class="flex justify-between items-center pb-2 border-b border-gray-200">
						<span class="font-medium">Seragam</span>
						<span class="font-semibold">Rp {biayaPendidikan.ma.seragam.toLocaleString()}</span>
					</li>
					<li class="flex justify-between items-center pb-2 border-b border-gray-200">
						<span class="font-medium">Kegiatan</span>
						<span class="font-semibold">Rp {biayaPendidikan.ma.kegiatan.toLocaleString()}</span>
					</li>
				</ul>
				<div class="mt-6 pt-4 border-t border-gray-300 flex justify-between items-center font-bold text-lg">
					<span>Total Per Bulan:</span>
					<span class="text-emerald-600">Rp {maTotalBulanan.toLocaleString()}</span>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Kontak Pendaftaran -->
<section class="bg-gradient-to-r from-blue-600 to-emerald-600 text-white py-20">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<h2 class="text-3xl font-bold mb-4">Informasi Pendaftaran</h2>
			<p class="text-xl text-blue-100">Hubungi kami untuk informasi lebih lanjut</p>
		</div>
		
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
			<div class="text-center">
				<div class="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
					<svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
					</svg>
				</div>
				<h3 class="text-lg font-semibold mb-2">Alamat</h3>
				<p class="text-blue-100">{kontakPendaftaran.alamat}</p>
			</div>
			
			<div class="text-center">
				<div class="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
					<svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
					</svg>
				</div>
				<h3 class="text-lg font-semibold mb-2">Telepon & WhatsApp</h3>
				<p class="text-blue-100">{kontakPendaftaran.telepon}</p>
				<p class="text-blue-100">{kontakPendaftaran.whatsapp}</p>
			</div>
			
			<div class="text-center">
				<div class="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
					<svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
					</svg>
				</div>
				<h3 class="text-lg font-semibold mb-2">Email & Jam Operasional</h3>
				<p class="text-blue-100">{kontakPendaftaran.email}</p>
				<p class="text-blue-100 text-sm">{kontakPendaftaran.jam_operasional}</p>
			</div>
		</div>
		
		<div class="text-center mt-12">
			<button class="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
				Hubungi kami 
			</button>
		</div>
	</div>
</section>