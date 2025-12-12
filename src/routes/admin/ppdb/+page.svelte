<script>
	import { onMount } from 'svelte';
	import ppdbData from '$lib/data/ppdb.json';
	
	// Load data
	let syaratUmum = [];
	let berkasPersyaratan = [];
	let jadwalPendaftaran = [];
	let prosedurPendaftaran = [];
	let tesSeleksi = [];
	let kontakPendaftaran = {};
	let biayaPendidikan = {};
	
	// Editing states
	let editingSection = null; // 'syaratUmum', 'berkasPersyaratan', 'jadwalPendaftaran', 'prosedurPendaftaran', 'tesSeleksi', 'kontakPendaftaran', 'biayaPendidikan'
	let editingIndex = null;
	let isEditing = false;
	let isEditingBiaya = false;
	
	// Form data
	let formData = {};
	
	// UI states
	let saving = false;
	let saveSuccess = false;
	
	onMount(async () => {
		syaratUmum = ppdbData.syaratUmum || [];
		berkasPersyaratan = ppdbData.berkasPersyaratan || [];
		jadwalPendaftaran = ppdbData.jadwalPendaftaran || [];
		prosedurPendaftaran = ppdbData.prosedurPendaftaran || [];
		tesSeleksi = ppdbData.tesSeleksi || [];
		kontakPendaftaran = ppdbData.kontakPendaftaran || {};
		biayaPendidikan = ppdbData.biayaPendidikan || {};
	});
	
	// Handle edit actions for arrays
	function handleEdit(section, index) {
		editingSection = section;
		editingIndex = index;
		isEditing = true;
		
		// Load data into form
		if (section === 'syaratUmum') {
			formData = { value: syaratUmum[index] };
		} else if (section === 'berkasPersyaratan') {
			formData = { value: berkasPersyaratan[index] };
		} else if (section === 'jadwalPendaftaran') {
			formData = { ...jadwalPendaftaran[index] };
		} else if (section === 'prosedurPendaftaran') {
			formData = { ...prosedurPendaftaran[index] };
		} else if (section === 'tesSeleksi') {
			formData = { ...tesSeleksi[index] };
		}
	}
	
	// Handle edit actions for objects
	function handleEditObject(section) {
		editingSection = section;
		isEditing = true;
		
		if (section === 'kontakPendaftaran') {
			formData = { ...kontakPendaftaran };
		} else if (section === 'biayaPendidikan') {
			isEditingBiaya = true;
			formData = {
				mts: { ...biayaPendidikan.mts },
				ma: { ...biayaPendidikan.ma }
			};
		}
	}
	
	// Handle delete actions
	function handleDelete(section, index) {
		if (confirm('Apakah Anda yakin ingin menghapus item ini?')) {
			if (section === 'syaratUmum') {
				syaratUmum = syaratUmum.filter((_, i) => i !== index);
			} else if (section === 'berkasPersyaratan') {
				berkasPersyaratan = berkasPersyaratan.filter((_, i) => i !== index);
			} else if (section === 'jadwalPendaftaran') {
				jadwalPendaftaran = jadwalPendaftaran.filter((_, i) => i !== index);
			} else if (section === 'prosedurPendaftaran') {
				prosedurPendaftaran = prosedurPendaftaran.filter((_, i) => i !== index);
			} else if (section === 'tesSeleksi') {
				tesSeleksi = tesSeleksi.filter((_, i) => i !== index);
			}
			savePpdbData();
		}
	}
	
	// Handle add new actions
	function handleAddNew(section) {
		editingSection = section;
		editingIndex = null;
		isEditing = true;
		isEditingBiaya = false;
		formData = getDefaultFormData(section);
	}
	
	// Get default form data based on section
	function getDefaultFormData(section) {
		if (section === 'syaratUmum') {
			return { value: '' };
		} else if (section === 'berkasPersyaratan') {
			return { value: '' };
		} else if (section === 'jadwalPendaftaran') {
			return {
				periode: '',
				tanggal: '',
				keterangan: ''
			};
		} else if (section === 'prosedurPendaftaran') {
			return {
				step: prosedurPendaftaran.length > 0 ? Math.max(...prosedurPendaftaran.map(p => p.step)) + 1 : 1,
				judul: '',
				deskripsi: ''
			};
		} else if (section === 'tesSeleksi') {
			return {
				jenis: '',
				deskripsi: ''
			};
		}
		return {};
	}
	
	// Cancel editing
	function handleCancel() {
		isEditing = false;
		isEditingBiaya = false;
		editingSection = null;
		editingIndex = null;
		saveSuccess = false;
	}
	
	// Submit form
	async function handleSubmit() {
		// Validate required fields
		if ((editingSection === 'syaratUmum' || editingSection === 'berkasPersyaratan') && !formData.value) {
			alert('Harap isi nilai');
			return;
		} else if (editingSection === 'jadwalPendaftaran' && (!formData.periode || !formData.tanggal)) {
			alert('Harap isi periode dan tanggal');
			return;
		} else if (editingSection === 'prosedurPendaftaran' && (!formData.judul || !formData.deskripsi)) {
			alert('Harap isi judul dan deskripsi');
			return;
		} else if (editingSection === 'tesSeleksi' && (!formData.jenis || !formData.deskripsi)) {
			alert('Harap isi jenis dan deskripsi');
			return;
		} else if (editingSection === 'kontakPendaftaran') {
			if (!formData.alamat || !formData.telepon || !formData.email) {
				alert('Harap isi alamat, telepon, dan email');
				return;
			}
		} else if (editingSection === 'biayaPendidikan') {
			// Validation for biaya pendidikan done in form
		}
		
		// Update or add data
		if (editingIndex !== null) {
			// Update existing item
			if (editingSection === 'syaratUmum') {
				syaratUmum[editingIndex] = formData.value;
			} else if (editingSection === 'berkasPersyaratan') {
				berkasPersyaratan[editingIndex] = formData.value;
			} else if (editingSection === 'jadwalPendaftaran') {
				jadwalPendaftaran[editingIndex] = { ...formData };
			} else if (editingSection === 'prosedurPendaftaran') {
				prosedurPendaftaran[editingIndex] = { ...formData };
			} else if (editingSection === 'tesSeleksi') {
				tesSeleksi[editingIndex] = { ...formData };
			}
		} else {
			// Add new item
			if (editingSection === 'syaratUmum') {
				syaratUmum = [...syaratUmum, formData.value];
			} else if (editingSection === 'berkasPersyaratan') {
				berkasPersyaratan = [...berkasPersyaratan, formData.value];
			} else if (editingSection === 'jadwalPendaftaran') {
				jadwalPendaftaran = [...jadwalPendaftaran, { ...formData }];
			} else if (editingSection === 'prosedurPendaftaran') {
				prosedurPendaftaran = [...prosedurPendaftaran, { ...formData }];
			} else if (editingSection === 'tesSeleksi') {
				tesSeleksi = [...tesSeleksi, { ...formData }];
			}
		}
		
		await savePpdbData();
		isEditing = false;
		isEditingBiaya = false;
		editingSection = null;
		editingIndex = null;
	}
	
	// Submit object form (for kontak and biaya)
	async function handleSubmitObject() {
		if (editingSection === 'kontakPendaftaran') {
			kontakPendaftaran = { ...formData };
		} else if (editingSection === 'biayaPendidikan') {
			biayaPendidikan = { ...formData };
		}
		
		await savePpdbData();
		isEditing = false;
		isEditingBiaya = false;
		editingSection = null;
	}
	
	// Save data to file
	async function savePpdbData() {
		saving = true;
		saveSuccess = false;
		try {
			const dataToSave = {
				syaratUmum,
				berkasPersyaratan,
				jadwalPendaftaran,
				prosedurPendaftaran,
				tesSeleksi,
				kontakPendaftaran,
				biayaPendidikan
			};
			
			const response = await fetch('/admin/api/savePpdb', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify(dataToSave)
			});
			
			const result = await response.json();
			
			if (result.success) {
				saveSuccess = true;
				// Hide success message after 3 seconds
				setTimeout(() => {
					saveSuccess = false;
				}, 3000);
			} else {
				alert('Gagal menyimpan data: ' + result.message);
			}
		} catch (error) {
			console.error('Error saving PPDB data:', error);
			alert('Terjadi kesalahan saat menyimpan data');
		} finally {
			saving = false;
		}
	}
	
	// Export to JSON
	function exportToJson() {
		const dataToExport = {
			syaratUmum,
			berkasPersyaratan,
			jadwalPendaftaran,
			prosedurPendaftaran,
			tesSeleksi,
			kontakPendaftaran,
			biayaPendidikan
		};
		const jsonData = JSON.stringify(dataToExport, null, 2);
		const blob = new Blob([jsonData], { type: 'application/json' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = 'ppdb.json';
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
	}
</script>

<svelte:head>
	<title>Admin - Kelola Data PPDB</title>
</svelte:head>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
	<div class="mb-8">
		<h1 class="text-3xl font-bold text-gray-900 mb-2">Kelola Data PPDB</h1>
		<p class="text-gray-600">Kelola data penerimaan peserta didik baru</p>
	</div>
	
	{#if isEditing}
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<h2 class="text-2xl font-bold text-gray-900 mb-6">
				{editingIndex !== null ? 'Edit Item' : 'Tambah Item Baru'}
				{#if editingSection === 'syaratUmum'} - Syarat Umum
				{:else if editingSection === 'berkasPersyaratan'} - Berkas Persyaratan
				{:else if editingSection === 'jadwalPendaftaran'} - Jadwal Pendaftaran
				{:else if editingSection === 'prosedurPendaftaran'} - Prosedur Pendaftaran
				{:else if editingSection === 'tesSeleksi'} - Tes Seleksi
				{:else if editingSection === 'kontakPendaftaran'} - Kontak Pendaftaran
				{:else if editingSection === 'biayaPendidikan'} - Biaya Pendidikan
				{/if}
			</h2>
			
			<form on:submit|preventDefault={handleSubmit} class="space-y-6">
				{#if editingSection === 'syaratUmum' || editingSection === 'berkasPersyaratan'}
					<div>
						<label for="value" class="block text-sm font-medium text-gray-700 mb-1">
							{editingSection === 'syaratUmum' ? 'Syarat' : 'Berkas'}
						</label>
						<input 
							type="text" 
							id="value" 
							bind:value={formData.value}
							class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
							placeholder={editingSection === 'syaratUmum' ? 'Masukkan syarat umum' : 'Masukkan berkas persyaratan'}
						/>
					</div>
				{:else if editingSection === 'jadwalPendaftaran'}
					<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
						<div>
							<label for="periode" class="block text-sm font-medium text-gray-700 mb-1">Periode *</label>
							<input 
								type="text" 
								id="periode" 
								bind:value={formData.periode}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: Gelombang 1"
							/>
						</div>
						
						<div>
							<label for="tanggal" class="block text-sm font-medium text-gray-700 mb-1">Tanggal *</label>
							<input 
								type="text" 
								id="tanggal" 
								bind:value={formData.tanggal}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: 1 Januari - 31 Maret 2024"
							/>
						</div>
						
						<div>
							<label for="keterangan" class="block text-sm font-medium text-gray-700 mb-1">Keterangan</label>
							<input 
								type="text" 
								id="keterangan" 
								bind:value={formData.keterangan}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: Potongan biaya 15%"
							/>
						</div>
					</div>
				{:else if editingSection === 'prosedurPendaftaran'}
					<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
						<div>
							<label for="step" class="block text-sm font-medium text-gray-700 mb-1">Langkah</label>
							<input 
								type="number" 
								id="step" 
								bind:value={formData.step}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Nomor langkah"
							/>
						</div>
						
						<div>
							<label for="judul" class="block text-sm font-medium text-gray-700 mb-1">Judul *</label>
							<input 
								type="text" 
								id="judul" 
								bind:value={formData.judul}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan judul prosedur"
							/>
						</div>
						
						<div class="md:col-span-3">
							<label for="deskripsi" class="block text-sm font-medium text-gray-700 mb-1">Deskripsi *</label>
							<textarea 
								id="deskripsi" 
								bind:value={formData.deskripsi}
								rows="3"
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan deskripsi prosedur"
							></textarea>
						</div>
					</div>
				{:else if editingSection === 'tesSeleksi'}
					<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
						<div>
							<label for="jenis" class="block text-sm font-medium text-gray-700 mb-1">Jenis Tes *</label>
							<input 
								type="text" 
								id="jenis" 
								bind:value={formData.jenis}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: Tes Akademik"
							/>
						</div>
						
						<div>
							<label for="deskripsi" class="block text-sm font-medium text-gray-700 mb-1">Deskripsi *</label>
							<input 
								type="text" 
								id="deskripsi" 
								bind:value={formData.deskripsi}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan deskripsi tes"
							/>
						</div>
					</div>
				{:else if editingSection === 'kontakPendaftaran' && !isEditingBiaya}
					<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
						<div>
							<label for="alamat" class="block text-sm font-medium text-gray-700 mb-1">Alamat *</label>
							<input 
								type="text" 
								id="alamat" 
								bind:value={formData.alamat}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan alamat lengkap"
							/>
						</div>
						
						<div>
							<label for="telepon" class="block text-sm font-medium text-gray-700 mb-1">Telepon *</label>
							<input 
								type="text" 
								id="telepon" 
								bind:value={formData.telepon}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: 0812-2220-8883"
							/>
						</div>
						
						<div>
							<label for="whatsapp" class="block text-sm font-medium text-gray-700 mb-1">WhatsApp</label>
							<input 
								type="text" 
								id="whatsapp" 
								bind:value={formData.whatsapp}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: 0812-3456-7890"
							/>
						</div>
						
						<div>
							<label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email *</label>
							<input 
								type="email" 
								id="email" 
								bind:value={formData.email}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: ppdb@ppwhbangil.id"
							/>
						</div>
						
						<div class="md:col-span-2">
							<label for="jam_operasional" class="block text-sm font-medium text-gray-700 mb-1">Jam Operasional</label>
							<input 
								type="text" 
								id="jam_operasional" 
								bind:value={formData.jam_operasional}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: Senin - Sabtu: 08:00 - 16:00 WIB"
							/>
						</div>
					</div>
				{:else if editingSection === 'biayaPendidikan' && isEditingBiaya}
					<div class="space-y-8">
						<!-- MTs Section -->
						<div class="border border-gray-200 rounded-lg p-6">
							<h3 class="text-xl font-bold text-gray-900 mb-4">Madrasah Tsanawiyah (MTs)</h3>
							
							<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
								<div>
									<label for="mts_nama" class="block text-sm font-medium text-gray-700 mb-1">Nama</label>
									<input 
										type="text" 
										id="mts_nama" 
										bind:value={formData.mts.nama}
										class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
										placeholder="Nama program"
									/>
								</div>
								
								<div>
									<label for="mts_biaya_masuk" class="block text-sm font-medium text-gray-700 mb-1">Biaya Masuk (Rp)</label>
									<input 
										type="number" 
										id="mts_biaya_masuk" 
										bind:value={formData.mts.biaya_masuk}
										class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
										placeholder="Contoh: 9500000"
									/>
								</div>
								
								<div>
									<label for="mts_spp_bulan" class="block text-sm font-medium text-gray-700 mb-1">SPP Bulanan (Rp)</label>
									<input 
										type="number" 
										id="mts_spp_bulan" 
										bind:value={formData.mts.spp_bulan}
										class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
										placeholder="Contoh: 750000"
									/>
								</div>
								
								<div>
									<label for="mts_makan" class="block text-sm font-medium text-gray-700 mb-1">Uang Makan (Rp)</label>
									<input 
										type="number" 
										id="mts_makan" 
										bind:value={formData.mts.makan}
										class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
										placeholder="Contoh: 450000"
									/>
								</div>
								
								<div>
									<label for="mts_asrama" class="block text-sm font-medium text-gray-700 mb-1">Asrama (Rp)</label>
									<input 
										type="number" 
										id="mts_asrama" 
										bind:value={formData.mts.asrama}
										class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
										placeholder="Contoh: 350000"
									/>
								</div>
								
								<div>
									<label for="mts_seragam" class="block text-sm font-medium text-gray-700 mb-1">Seragam (Rp)</label>
									<input 
										type="number" 
										id="mts_seragam" 
										bind:value={formData.mts.seragam}
										class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
										placeholder="Contoh: 900000"
									/>
								</div>
								
								<div>
									<label for="mts_kegiatan" class="block text-sm font-medium text-gray-700 mb-1">Kegiatan (Rp)</label>
									<input 
										type="number" 
										id="mts_kegiatan" 
										bind:value={formData.mts.kegiatan}
										class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
										placeholder="Contoh: 250000"
									/>
								</div>
							</div>
						</div>
						
						<!-- MA Section -->
						<div class="border border-gray-200 rounded-lg p-6">
							<h3 class="text-xl font-bold text-gray-900 mb-4">Madrasah Aliyah (MA)</h3>
							
							<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
								<div>
									<label for="ma_nama" class="block text-sm font-medium text-gray-700 mb-1">Nama</label>
									<input 
										type="text" 
										id="ma_nama" 
										bind:value={formData.ma.nama}
										class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
										placeholder="Nama program"
									/>
								</div>
								
								<div>
									<label for="ma_biaya_masuk" class="block text-sm font-medium text-gray-700 mb-1">Biaya Masuk (Rp)</label>
									<input 
										type="number" 
										id="ma_biaya_masuk" 
										bind:value={formData.ma.biaya_masuk}
										class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
										placeholder="Contoh: 10500000"
									/>
								</div>
								
								<div>
									<label for="ma_spp_bulan" class="block text-sm font-medium text-gray-700 mb-1">SPP Bulanan (Rp)</label>
									<input 
										type="number" 
										id="ma_spp_bulan" 
										bind:value={formData.ma.spp_bulan}
										class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
										placeholder="Contoh: 850000"
									/>
								</div>
								
								<div>
									<label for="ma_makan" class="block text-sm font-medium text-gray-700 mb-1">Uang Makan (Rp)</label>
									<input 
										type="number" 
										id="ma_makan" 
										bind:value={formData.ma.makan}
										class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
										placeholder="Contoh: 500000"
									/>
								</div>
								
								<div>
									<label for="ma_asrama" class="block text-sm font-medium text-gray-700 mb-1">Asrama (Rp)</label>
									<input 
										type="number" 
										id="ma_asrama" 
										bind:value={formData.ma.asrama}
										class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
										placeholder="Contoh: 400000"
									/>
								</div>
								
								<div>
									<label for="ma_seragam" class="block text-sm font-medium text-gray-700 mb-1">Seragam (Rp)</label>
									<input 
										type="number" 
										id="ma_seragam" 
										bind:value={formData.ma.seragam}
										class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
										placeholder="Contoh: 1000000"
									/>
								</div>
								
								<div>
									<label for="ma_kegiatan" class="block text-sm font-medium text-gray-700 mb-1">Kegiatan (Rp)</label>
									<input 
										type="number" 
										id="ma_kegiatan" 
										bind:value={formData.ma.kegiatan}
										class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
										placeholder="Contoh: 300000"
									/>
								</div>
							</div>
						</div>
					</div>
				{/if}
				
				<div class="flex justify-end space-x-4 pt-4">
					<button 
						type="button"
						on:click={handleCancel}
						class="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
					>
						Batal
					</button>
					<div class="relative">
						<button 
							type="submit"
							class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
							disabled={saving}
						>
							{#if saving}
								<svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
									<circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
									<path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
								</svg>
								Menyimpan...
							{:else}
								Simpan Data
							{/if}
						</button>
						{#if saveSuccess}
							<div class="absolute top-full mt-2 right-0 px-3 py-1 bg-green-100 text-green-800 text-sm rounded-md">
								Tersimpan!
							</div>
						{/if}
					</div>
				</div>
			</form>
		</div>
	{:else}
		<!-- Syarat Umum Section -->
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<div class="flex justify-between items-center mb-6">
				<h2 class="text-2xl font-bold text-gray-900">Syarat Umum</h2>
				<button 
					on:click={() => handleAddNew('syaratUmum')}
					class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
				>
					<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
						<path fill-rule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clip-rule="evenodd" />
					</svg>
					Tambah Syarat
				</button>
			</div>
			
			<div class="overflow-x-auto">
				<table class="min-w-full divide-y divide-gray-200">
					<thead class="bg-gray-50">
						<tr>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Syarat</th>
							<th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
						</tr>
					</thead>
					<tbody class="bg-white divide-y divide-gray-200">
						{#each syaratUmum as syarat, index}
							<tr class="hover:bg-gray-50">
								<td class="px-6 py-4 whitespace-normal">
									<div class="text-sm text-gray-900">{syarat}</div>
								</td>
								<td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
									<button 
										on:click={() => handleEdit('syaratUmum', index)}
										class="text-blue-600 hover:text-blue-900 mr-4"
									>
										Edit
									</button>
									<button 
										on:click={() => handleDelete('syaratUmum', index)}
										class="text-red-600 hover:text-red-900"
									>
										Hapus
									</button>
								</td>
							</tr>
						{:else}
							<tr>
								<td colspan="2" class="px-6 py-4 text-center text-sm text-gray-500">
									Belum ada syarat umum. Klik "Tambah Syarat" untuk menambahkan.
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
		
		<!-- Berkas Persyaratan Section -->
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<div class="flex justify-between items-center mb-6">
				<h2 class="text-2xl font-bold text-gray-900">Berkas Persyaratan</h2>
				<button 
					on:click={() => handleAddNew('berkasPersyaratan')}
					class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
				>
					<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
						<path fill-rule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clip-rule="evenodd" />
					</svg>
					Tambah Berkas
				</button>
			</div>
			
			<div class="overflow-x-auto">
				<table class="min-w-full divide-y divide-gray-200">
					<thead class="bg-gray-50">
						<tr>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Berkas</th>
							<th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
						</tr>
					</thead>
					<tbody class="bg-white divide-y divide-gray-200">
						{#each berkasPersyaratan as berkas, index}
							<tr class="hover:bg-gray-50">
								<td class="px-6 py-4 whitespace-normal">
									<div class="text-sm text-gray-900">{berkas}</div>
								</td>
								<td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
									<button 
										on:click={() => handleEdit('berkasPersyaratan', index)}
										class="text-blue-600 hover:text-blue-900 mr-4"
									>
										Edit
									</button>
									<button 
										on:click={() => handleDelete('berkasPersyaratan', index)}
										class="text-red-600 hover:text-red-900"
									>
										Hapus
									</button>
								</td>
							</tr>
						{:else}
							<tr>
								<td colspan="2" class="px-6 py-4 text-center text-sm text-gray-500">
									Belum ada berkas persyaratan. Klik "Tambah Berkas" untuk menambahkan.
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
		
		<!-- Jadwal Pendaftaran Section -->
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<div class="flex justify-between items-center mb-6">
				<h2 class="text-2xl font-bold text-gray-900">Jadwal Pendaftaran</h2>
				<button 
					on:click={() => handleAddNew('jadwalPendaftaran')}
					class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
				>
					<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
						<path fill-rule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clip-rule="evenodd" />
					</svg>
					Tambah Jadwal
				</button>
			</div>
			
			<div class="overflow-x-auto">
				<table class="min-w-full divide-y divide-gray-200">
					<thead class="bg-gray-50">
						<tr>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Periode</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tanggal</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Keterangan</th>
							<th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
						</tr>
					</thead>
					<tbody class="bg-white divide-y divide-gray-200">
						{#each jadwalPendaftaran as jadwal, index}
							<tr class="hover:bg-gray-50">
								<td class="px-6 py-4 whitespace-nowrap">
									<div class="text-sm font-medium text-gray-900">{jadwal.periode}</div>
								</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{jadwal.tanggal}</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{jadwal.keterangan}</td>
								<td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
									<button 
										on:click={() => handleEdit('jadwalPendaftaran', index)}
										class="text-blue-600 hover:text-blue-900 mr-4"
									>
										Edit
									</button>
									<button 
										on:click={() => handleDelete('jadwalPendaftaran', index)}
										class="text-red-600 hover:text-red-900"
									>
										Hapus
									</button>
								</td>
							</tr>
						{:else}
							<tr>
								<td colspan="4" class="px-6 py-4 text-center text-sm text-gray-500">
									Belum ada jadwal pendaftaran. Klik "Tambah Jadwal" untuk menambahkan.
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
		
		<!-- Prosedur Pendaftaran Section -->
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<div class="flex justify-between items-center mb-6">
				<h2 class="text-2xl font-bold text-gray-900">Prosedur Pendaftaran</h2>
				<button 
					on:click={() => handleAddNew('prosedurPendaftaran')}
					class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
				>
					<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
						<path fill-rule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clip-rule="evenodd" />
					</svg>
					Tambah Prosedur
				</button>
			</div>
			
			<div class="overflow-x-auto">
				<table class="min-w-full divide-y divide-gray-200">
					<thead class="bg-gray-50">
						<tr>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Langkah</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Judul</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Deskripsi</th>
							<th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
						</tr>
					</thead>
					<tbody class="bg-white divide-y divide-gray-200">
						{#each prosedurPendaftaran as prosedur, index}
							<tr class="hover:bg-gray-50">
								<td class="px-6 py-4 whitespace-nowrap">
									<div class="text-sm font-medium text-gray-900">{prosedur.step}</div>
								</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{prosedur.judul}</td>
								<td class="px-6 py-4 text-sm text-gray-500 max-w-md">{prosedur.deskripsi}</td>
								<td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
									<button 
										on:click={() => handleEdit('prosedurPendaftaran', index)}
										class="text-blue-600 hover:text-blue-900 mr-4"
									>
										Edit
									</button>
									<button 
										on:click={() => handleDelete('prosedurPendaftaran', index)}
										class="text-red-600 hover:text-red-900"
									>
										Hapus
									</button>
								</td>
							</tr>
						{:else}
							<tr>
								<td colspan="4" class="px-6 py-4 text-center text-sm text-gray-500">
									Belum ada prosedur pendaftaran. Klik "Tambah Prosedur" untuk menambahkan.
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
		
		<!-- Tes Seleksi Section -->
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<div class="flex justify-between items-center mb-6">
				<h2 class="text-2xl font-bold text-gray-900">Tes Seleksi</h2>
				<button 
					on:click={() => handleAddNew('tesSeleksi')}
					class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
				>
					<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
						<path fill-rule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clip-rule="evenodd" />
					</svg>
					Tambah Tes
				</button>
			</div>
			
			<div class="overflow-x-auto">
				<table class="min-w-full divide-y divide-gray-200">
					<thead class="bg-gray-50">
						<tr>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Jenis Tes</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Deskripsi</th>
							<th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
						</tr>
					</thead>
					<tbody class="bg-white divide-y divide-gray-200">
						{#each tesSeleksi as tes, index}
							<tr class="hover:bg-gray-50">
								<td class="px-6 py-4 whitespace-nowrap">
									<div class="text-sm font-medium text-gray-900">{tes.jenis}</div>
								</td>
								<td class="px-6 py-4 text-sm text-gray-500 max-w-md">{tes.deskripsi}</td>
								<td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
									<button 
										on:click={() => handleEdit('tesSeleksi', index)}
										class="text-blue-600 hover:text-blue-900 mr-4"
									>
										Edit
									</button>
									<button 
										on:click={() => handleDelete('tesSeleksi', index)}
										class="text-red-600 hover:text-red-900"
									>
										Hapus
									</button>
								</td>
							</tr>
						{:else}
							<tr>
								<td colspan="3" class="px-6 py-4 text-center text-sm text-gray-500">
									Belum ada tes seleksi. Klik "Tambah Tes" untuk menambahkan.
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
		
		<!-- Kontak Pendaftaran Section -->
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<div class="flex justify-between items-center mb-6">
				<h2 class="text-2xl font-bold text-gray-900">Kontak Pendaftaran</h2>
				<button 
					on:click={() => handleEditObject('kontakPendaftaran')}
					class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
				>
					<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
						<path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
					</svg>
					Edit Kontak
				</button>
			</div>
			
			<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
				<div class="border border-gray-200 rounded-lg p-6">
					<h3 class="text-lg font-medium text-gray-900 mb-4">Informasi Kontak</h3>
					<dl class="grid grid-cols-1 gap-4">
						<div>
							<dt class="text-sm font-medium text-gray-500">Alamat</dt>
							<dd class="mt-1 text-sm text-gray-900">{kontakPendaftaran.alamat || '-'}</dd>
						</div>
						<div>
							<dt class="text-sm font-medium text-gray-500">Telepon</dt>
							<dd class="mt-1 text-sm text-gray-900">{kontakPendaftaran.telepon || '-'}</dd>
						</div>
						<div>
							<dt class="text-sm font-medium text-gray-500">WhatsApp</dt>
							<dd class="mt-1 text-sm text-gray-900">{kontakPendaftaran.whatsapp || '-'}</dd>
						</div>
						<div>
							<dt class="text-sm font-medium text-gray-500">Email</dt>
							<dd class="mt-1 text-sm text-gray-900">{kontakPendaftaran.email || '-'}</dd>
						</div>
						<div>
							<dt class="text-sm font-medium text-gray-500">Jam Operasional</dt>
							<dd class="mt-1 text-sm text-gray-900">{kontakPendaftaran.jam_operasional || '-'}</dd>
						</div>
					</dl>
				</div>
			</div>
		</div>
		
		<!-- Biaya Pendidikan Section -->
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<div class="flex justify-between items-center mb-6">
				<h2 class="text-2xl font-bold text-gray-900">Biaya Pendidikan</h2>
				<button 
					on:click={() => handleEditObject('biayaPendidikan')}
					class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
				>
					<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
						<path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
					</svg>
					Edit Biaya
				</button>
			</div>
			
			<div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
				<!-- MTs Card -->
				<div class="border border-gray-200 rounded-lg p-6">
					<h3 class="text-xl font-bold text-center text-blue-600 mb-6">
						{biayaPendidikan.mts?.nama || 'Madrasah Tsanawiyah (MTs)'}
					</h3>
					<ul class="space-y-4">
						<li class="flex justify-between items-center pb-2 border-b border-gray-200">
							<span class="font-medium">Biaya Masuk</span>
							<span class="font-semibold">
								Rp {(biayaPendidikan.mts?.biaya_masuk || 0).toLocaleString()}
							</span>
						</li>
						<li class="flex justify-between items-center pb-2 border-b border-gray-200">
							<span class="font-medium">SPP Bulanan</span>
							<span class="font-semibold">
								Rp {(biayaPendidikan.mts?.spp_bulan || 0).toLocaleString()}
							</span>
						</li>
						<li class="flex justify-between items-center pb-2 border-b border-gray-200">
							<span class="font-medium">Uang Makan</span>
							<span class="font-semibold">
								Rp {(biayaPendidikan.mts?.makan || 0).toLocaleString()}
							</span>
						</li>
						<li class="flex justify-between items-center pb-2 border-b border-gray-200">
							<span class="font-medium">Asrama</span>
							<span class="font-semibold">
								Rp {(biayaPendidikan.mts?.asrama || 0).toLocaleString()}
							</span>
						</li>
						<li class="flex justify-between items-center pb-2 border-b border-gray-200">
							<span class="font-medium">Seragam</span>
							<span class="font-semibold">
								Rp {(biayaPendidikan.mts?.seragam || 0).toLocaleString()}
							</span>
						</li>
						<li class="flex justify-between items-center pb-2 border-b border-gray-200">
							<span class="font-medium">Kegiatan</span>
							<span class="font-semibold">
								Rp {(biayaPendidikan.mts?.kegiatan || 0).toLocaleString()}
							</span>
						</li>
						{#if biayaPendidikan.mts}
							<li class="flex justify-between items-center pt-4 border-t border-gray-300 font-bold text-lg">
								<span>Total Per Bulan:</span>
								<span class="text-blue-600">
									Rp {(
										(biayaPendidikan.mts.spp_bulan || 0) +
										(biayaPendidikan.mts.makan || 0) +
										(biayaPendidikan.mts.asrama || 0) +
										(biayaPendidikan.mts.kegiatan || 0)
									).toLocaleString()}
								</span>
							</li>
						{/if}
					</ul>
				</div>
				
				<!-- MA Card -->
				<div class="border border-gray-200 rounded-lg p-6">
					<h3 class="text-xl font-bold text-center text-emerald-600 mb-6">
						{biayaPendidikan.ma?.nama || 'Madrasah Aliyah (MA)'}
					</h3>
					<ul class="space-y-4">
						<li class="flex justify-between items-center pb-2 border-b border-gray-200">
							<span class="font-medium">Biaya Masuk</span>
							<span class="font-semibold">
								Rp {(biayaPendidikan.ma?.biaya_masuk || 0).toLocaleString()}
							</span>
						</li>
						<li class="flex justify-between items-center pb-2 border-b border-gray-200">
							<span class="font-medium">SPP Bulanan</span>
							<span class="font-semibold">
								Rp {(biayaPendidikan.ma?.spp_bulan || 0).toLocaleString()}
							</span>
						</li>
						<li class="flex justify-between items-center pb-2 border-b border-gray-200">
							<span class="font-medium">Uang Makan</span>
							<span class="font-semibold">
								Rp {(biayaPendidikan.ma?.makan || 0).toLocaleString()}
							</span>
						</li>
						<li class="flex justify-between items-center pb-2 border-b border-gray-200">
							<span class="font-medium">Asrama</span>
							<span class="font-semibold">
								Rp {(biayaPendidikan.ma?.asrama || 0).toLocaleString()}
							</span>
						</li>
						<li class="flex justify-between items-center pb-2 border-b border-gray-200">
							<span class="font-medium">Seragam</span>
							<span class="font-semibold">
								Rp {(biayaPendidikan.ma?.seragam || 0).toLocaleString()}
							</span>
						</li>
						<li class="flex justify-between items-center pb-2 border-b border-gray-200">
							<span class="font-medium">Kegiatan</span>
							<span class="font-semibold">
								Rp {(biayaPendidikan.ma?.kegiatan || 0).toLocaleString()}
							</span>
						</li>
						{#if biayaPendidikan.ma}
							<li class="flex justify-between items-center pt-4 border-t border-gray-300 font-bold text-lg">
								<span>Total Per Bulan:</span>
								<span class="text-emerald-600">
									Rp {(
										(biayaPendidikan.ma.spp_bulan || 0) +
										(biayaPendidikan.ma.makan || 0) +
										(biayaPendidikan.ma.asrama || 0) +
										(biayaPendidikan.ma.kegiatan || 0)
									).toLocaleString()}
								</span>
							</li>
						{/if}
					</ul>
				</div>
			</div>
		</div>
		
		<!-- Export Button -->
		<div class="mt-6 flex justify-end">
			<button 
				on:click={exportToJson}
				class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center"
			>
				<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
					<path fill-rule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clip-rule="evenodd" />
				</svg>
				Ekspor ke JSON
			</button>
		</div>
	{/if}
</div>