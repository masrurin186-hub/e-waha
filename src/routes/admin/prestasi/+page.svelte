<script>
	import { onMount } from 'svelte';
	import prestasiData from '$lib/data/prestasi.json';
	
	// Main data structures
	let prestasi = [];
	let prestasiTerbaru = [];
	let statistikPrestasi = {};
	let kategoriPrestasi = [];
	let prestasiGemilang = [];
	let alumniTeladan = [];
	
	// Form states
	let isEditing = false;
	let editingSection = '';
	let editingIndex = -1;
	let formData = {};
	
	// UI states
	let saving = false;
	let saveSuccess = false;
	
	onMount(async () => {
		// Initialize data from JSON
		prestasi = prestasiData.prestasi || [];
		prestasiTerbaru = prestasiData.prestasiTerbaru || [];
		statistikPrestasi = prestasiData.statistikPrestasi || {};
		kategoriPrestasi = prestasiData.kategoriPrestasi || [];
		prestasiGemilang = prestasiData.prestasiGemilang || [];
		alumniTeladan = prestasiData.alumniTeladan || [];
	});
	
	// Helper functions for different sections
	function handleEditPrestasi(index) {
		editingSection = 'prestasi';
		editingIndex = index;
		isEditing = true;
		formData = { ...prestasi[index] };
	}
	
	function handleEditPrestasiTerbaru(index) {
		editingSection = 'prestasiTerbaru';
		editingIndex = index;
		isEditing = true;
		formData = { ...prestasiTerbaru[index] };
	}
	
	function handleEditKategori(index) {
		editingSection = 'kategoriPrestasi';
		editingIndex = index;
		isEditing = true;
		formData = { ...kategoriPrestasi[index] };
	}
	
	function handleEditPrestasiGemilang(index) {
		editingSection = 'prestasiGemilang';
		editingIndex = index;
		isEditing = true;
		formData = { ...prestasiGemilang[index] };
	}
	
	function handleEditAlumni(index) {
		editingSection = 'alumniTeladan';
		editingIndex = index;
		isEditing = true;
		formData = { ...alumniTeladan[index] };
	}
	
	function handleEditStatistik() {
		editingSection = 'statistikPrestasi';
		isEditing = true;
		formData = { ...statistikPrestasi };
	}
	
	function handleAddNew(section) {
		editingSection = section;
		editingIndex = -1;
		isEditing = true;
		
		// Initialize form data based on section
		switch (section) {
			case 'prestasi':
				formData = {
					kategori: '',
					daftar: ['']
				};
				break;
			case 'prestasiTerbaru':
				formData = {
					tahun: '',
					nama: '',
					kelas: '',
					prestasi: '',
					penyelenggara: '',
					tingkat: '',
					hadiah: '',
					kategori: ''
				};
				break;
			case 'kategoriPrestasi':
				formData = {
					nama: '',
					jumlah: 0,
					icon: ''
				};
				break;
			case 'prestasiGemilang':
				formData = {
					tahun: '',
					prestasi: '',
					pemberi: '',
					keterangan: ''
				};
				break;
			case 'alumniTeladan':
				formData = {
					nama: '',
					angkatan: '',
					profesi: '',
					pencapaian: ''
				};
				break;
		}
	}
	
	function handleCancel() {
		isEditing = false;
		editingSection = '';
		editingIndex = -1;
		saveSuccess = false;
	}
	
	function handleAddListItem() {
		if (formData.daftar) {
			formData.daftar = [...formData.daftar, ''];
		}
	}
	
	function handleRemoveListItem(index) {
		if (formData.daftar && formData.daftar.length > 1) {
			formData.daftar = formData.daftar.filter((_, i) => i !== index);
		}
	}
	
	function updateListItem(index, value) {
		if (formData.daftar) {
			const newList = [...formData.daftar];
			newList[index] = value;
			formData.daftar = newList;
		}
	}
	
	async function handleSubmit() {
		// Validate required fields
		if (editingSection === 'prestasi' && (!formData.kategori || !formData.daftar || formData.daftar.some(item => !item.trim()))) {
			alert('Harap isi semua field yang diperlukan');
			return;
		}
		
		if (editingSection === 'prestasiTerbaru' && (!formData.tahun || !formData.nama || !formData.prestasi)) {
			alert('Harap isi field tahun, nama, dan prestasi');
			return;
		}
		
		if (editingSection === 'kategoriPrestasi' && (!formData.nama || formData.jumlah === undefined)) {
			alert('Harap isi nama dan jumlah');
			return;
		}
		
		if (editingSection === 'prestasiGemilang' && (!formData.tahun || !formData.prestasi)) {
			alert('Harap isi tahun dan prestasi');
			return;
		}
		
		if (editingSection === 'alumniTeladan' && (!formData.nama || !formData.angkatan)) {
			alert('Harap isi nama dan angkatan');
			return;
		}
		
		if (editingSection === 'statistikPrestasi' && 
			(formData.nasional === undefined || formData.provinsi === undefined || 
			 formData.regional === undefined || formData.kabupaten === undefined || 
			 formData.total === undefined)) {
			alert('Harap isi semua statistik');
			return;
		}
		
		// Update the appropriate data array
		switch (editingSection) {
			case 'prestasi':
				if (editingIndex >= 0) {
					prestasi[editingIndex] = { ...formData };
				} else {
					prestasi = [...prestasi, { ...formData }];
				}
				break;
			case 'prestasiTerbaru':
				if (editingIndex >= 0) {
					prestasiTerbaru[editingIndex] = { ...formData };
				} else {
					prestasiTerbaru = [...prestasiTerbaru, { ...formData }];
				}
				break;
			case 'kategoriPrestasi':
				if (editingIndex >= 0) {
					kategoriPrestasi[editingIndex] = { ...formData };
				} else {
					kategoriPrestasi = [...kategoriPrestasi, { ...formData }];
				}
				break;
			case 'prestasiGemilang':
				if (editingIndex >= 0) {
					prestasiGemilang[editingIndex] = { ...formData };
				} else {
					prestasiGemilang = [...prestasiGemilang, { ...formData }];
				}
				break;
			case 'alumniTeladan':
				if (editingIndex >= 0) {
					alumniTeladan[editingIndex] = { ...formData };
				} else {
					alumniTeladan = [...alumniTeladan, { ...formData }];
				}
				break;
			case 'statistikPrestasi':
				statistikPrestasi = { ...formData };
				break;
		}
		
		await savePrestasiData();
		isEditing = false;
		editingSection = '';
		editingIndex = -1;
	}
	
	async function handleDelete(section, index) {
		if (!confirm('Apakah Anda yakin ingin menghapus item ini?')) return;
		
		switch (section) {
			case 'prestasi':
				prestasi = prestasi.filter((_, i) => i !== index);
				break;
			case 'prestasiTerbaru':
				prestasiTerbaru = prestasiTerbaru.filter((_, i) => i !== index);
				break;
			case 'kategoriPrestasi':
				kategoriPrestasi = kategoriPrestasi.filter((_, i) => i !== index);
				break;
			case 'prestasiGemilang':
				prestasiGemilang = prestasiGemilang.filter((_, i) => i !== index);
				break;
			case 'alumniTeladan':
				alumniTeladan = alumniTeladan.filter((_, i) => i !== index);
				break;
		}
		
		await savePrestasiData();
	}
	
	async function savePrestasiData() {
		saving = true;
		saveSuccess = false;
		try {
			// Prepare data structure matching prestasi.json
			const dataToSave = {
				prestasi,
				prestasiTerbaru,
				statistikPrestasi,
				kategoriPrestasi,
				prestasiGemilang,
				alumniTeladan
			};
			
			const response = await fetch('/admin/api/savePrestasi', {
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
			console.error('Error saving data:', error);
			alert('Terjadi kesalahan saat menyimpan data');
		} finally {
			saving = false;
		}
	}
	
	function exportToJson() {
		const dataToExport = {
			prestasi,
			prestasiTerbaru,
			statistikPrestasi,
			kategoriPrestasi,
			prestasiGemilang,
			alumniTeladan
		};
		const jsonData = JSON.stringify(dataToExport, null, 2);
		const blob = new Blob([jsonData], { type: 'application/json' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = 'prestasi.json';
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
	}
</script>

<svelte:head>
	<title>Admin - Kelola Prestasi</title>
</svelte:head>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
	<div class="mb-8">
		<h1 class="text-3xl font-bold text-gray-900 mb-2">Kelola Data Prestasi</h1>
		<p class="text-gray-600">Kelola data prestasi santri dan alumni</p>
	</div>
	
	{#if isEditing}
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<h2 class="text-2xl font-bold text-gray-900 mb-6">
				{editingIndex >= 0 ? 'Edit' : 'Tambah'} {editingSection === 'prestasi' && 'Prestasi' ||
				  editingSection === 'prestasiTerbaru' && 'Prestasi Terbaru' ||
				  editingSection === 'kategoriPrestasi' && 'Kategori Prestasi' ||
				  editingSection === 'prestasiGemilang' && 'Prestasi Gemilang' ||
				  editingSection === 'alumniTeladan' && 'Alumni Teladan' ||
				  editingSection === 'statistikPrestasi' && 'Statistik Prestasi'}
			</h2>
			
			<form on:submit|preventDefault={handleSubmit} class="space-y-6">
				{#if editingSection === 'prestasi'}
					<div class="grid grid-cols-1 gap-6">
						<div>
							<label for="kategori" class="block text-sm font-medium text-gray-700 mb-1">Kategori *</label>
							<input 
								type="text" 
								id="kategori" 
								bind:value={formData.kategori}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan kategori prestasi"
							/>
						</div>
						
						<div>
							<label class="block text-sm font-medium text-gray-700 mb-1">Daftar Prestasi *</label>
							{#each formData.daftar as item, i}
								<div class="flex items-center mb-2">
									<input 
										type="text" 
										bind:value={formData.daftar[i]}
										class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
										placeholder="Masukkan prestasi"
									/>
									{#if formData.daftar.length > 1}
										<button 
											type="button"
											on:click={() => handleRemoveListItem(i)}
											class="ml-2 px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200"
										>
											Hapus
										</button>
									{/if}
								</div>
							{/each}
							<button 
								type="button"
								on:click={handleAddListItem}
								class="mt-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200"
							>
								Tambah Prestasi
							</button>
						</div>
					</div>
				{:else if editingSection === 'prestasiTerbaru'}
					<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
						<div>
							<label for="tahun" class="block text-sm font-medium text-gray-700 mb-1">Tahun *</label>
							<input 
								type="text" 
								id="tahun" 
								bind:value={formData.tahun}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan tahun"
							/>
						</div>
						
						<div>
							<label for="nama" class="block text-sm font-medium text-gray-700 mb-1">Nama *</label>
							<input 
								type="text" 
								id="nama" 
								bind:value={formData.nama}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan nama"
							/>
						</div>
						
						<div>
							<label for="kelas" class="block text-sm font-medium text-gray-700 mb-1">Kelas</label>
							<input 
								type="text" 
								id="kelas" 
								bind:value={formData.kelas}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan kelas"
							/>
						</div>
						
						<div>
							<label for="prestasi" class="block text-sm font-medium text-gray-700 mb-1">Prestasi *</label>
							<input 
								type="text" 
								id="prestasi" 
								bind:value={formData.prestasi}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan prestasi"
							/>
						</div>
						
						<div>
							<label for="penyelenggara" class="block text-sm font-medium text-gray-700 mb-1">Penyelenggara</label>
							<input 
								type="text" 
								id="penyelenggara" 
								bind:value={formData.penyelenggara}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan penyelenggara"
							/>
						</div>
						
						<div>
							<label for="tingkat" class="block text-sm font-medium text-gray-700 mb-1">Tingkat</label>
							<input 
								type="text" 
								id="tingkat" 
								bind:value={formData.tingkat}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan tingkat"
							/>
						</div>
						
						<div>
							<label for="hadiah" class="block text-sm font-medium text-gray-700 mb-1">Hadiah</label>
							<input 
								type="text" 
								id="hadiah" 
								bind:value={formData.hadiah}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan hadiah"
							/>
						</div>
						
						<div>
							<label for="kategoriPrestasi" class="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
							<input 
								type="text" 
								id="kategoriPrestasi" 
								bind:value={formData.kategori}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan kategori"
							/>
						</div>
					</div>
				{:else if editingSection === 'kategoriPrestasi'}
					<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
						<div>
							<label for="namaKategori" class="block text-sm font-medium text-gray-700 mb-1">Nama *</label>
							<input 
								type="text" 
								id="namaKategori" 
								bind:value={formData.nama}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan nama kategori"
							/>
						</div>
						
						<div>
							<label for="jumlah" class="block text-sm font-medium text-gray-700 mb-1">Jumlah *</label>
							<input 
								type="number" 
								id="jumlah" 
								bind:value={formData.jumlah}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan jumlah"
							/>
						</div>
						
						<div>
							<label for="icon" class="block text-sm font-medium text-gray-700 mb-1">Icon</label>
							<input 
								type="text" 
								id="icon" 
								bind:value={formData.icon}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan icon (emoji)"
							/>
						</div>
					</div>
				{:else if editingSection === 'prestasiGemilang'}
					<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
						<div>
							<label for="tahunGemilang" class="block text-sm font-medium text-gray-700 mb-1">Tahun *</label>
							<input 
								type="text" 
								id="tahunGemilang" 
								bind:value={formData.tahun}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan tahun"
							/>
						</div>
						
						<div>
							<label for="prestasiGemilang" class="block text-sm font-medium text-gray-700 mb-1">Prestasi *</label>
							<input 
								type="text" 
								id="prestasiGemilang" 
								bind:value={formData.prestasi}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan prestasi"
							/>
						</div>
						
						<div>
							<label for="pemberi" class="block text-sm font-medium text-gray-700 mb-1">Pemberi</label>
							<input 
								type="text" 
								id="pemberi" 
								bind:value={formData.pemberi}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan pemberi prestasi"
							/>
						</div>
						
						<div>
							<label for="keterangan" class="block text-sm font-medium text-gray-700 mb-1">Keterangan</label>
							<input 
								type="text" 
								id="keterangan" 
								bind:value={formData.keterangan}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan keterangan"
							/>
						</div>
					</div>
				{:else if editingSection === 'alumniTeladan'}
					<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
						<div>
							<label for="namaAlumni" class="block text-sm font-medium text-gray-700 mb-1">Nama *</label>
							<input 
								type="text" 
								id="namaAlumni" 
								bind:value={formData.nama}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan nama alumni"
							/>
						</div>
						
						<div>
							<label for="angkatan" class="block text-sm font-medium text-gray-700 mb-1">Angkatan *</label>
							<input 
								type="text" 
								id="angkatan" 
								bind:value={formData.angkatan}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan angkatan"
							/>
						</div>
						
						<div>
							<label for="profesi" class="block text-sm font-medium text-gray-700 mb-1">Profesi</label>
							<input 
								type="text" 
								id="profesi" 
								bind:value={formData.profesi}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan profesi"
							/>
						</div>
						
						<div class="md:col-span-2">
							<label for="pencapaian" class="block text-sm font-medium text-gray-700 mb-1">Pencapaian</label>
							<textarea 
								id="pencapaian" 
								bind:value={formData.pencapaian}
								rows="3"
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan pencapaian"
							></textarea>
						</div>
					</div>
				{:else if editingSection === 'statistikPrestasi'}
					<div class="grid grid-cols-1 md:grid-cols-5 gap-6">
						<div>
							<label for="nasional" class="block text-sm font-medium text-gray-700 mb-1">Nasional</label>
							<input 
								type="number" 
								id="nasional" 
								bind:value={formData.nasional}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
							/>
						</div>
						
						<div>
							<label for="provinsi" class="block text-sm font-medium text-gray-700 mb-1">Provinsi</label>
							<input 
								type="number" 
								id="provinsi" 
								bind:value={formData.provinsi}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
							/>
						</div>
						
						<div>
							<label for="regional" class="block text-sm font-medium text-gray-700 mb-1">Regional</label>
							<input 
								type="number" 
								id="regional" 
								bind:value={formData.regional}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
							/>
						</div>
						
						<div>
							<label for="kabupaten" class="block text-sm font-medium text-gray-700 mb-1">Kabupaten</label>
							<input 
								type="number" 
								id="kabupaten" 
								bind:value={formData.kabupaten}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
							/>
						</div>
						
						<div>
							<label for="total" class="block text-sm font-medium text-gray-700 mb-1">Total</label>
							<input 
								type="number" 
								id="total" 
								bind:value={formData.total}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
							/>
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
		<!-- Statistik Prestasi Section -->
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<div class="flex justify-between items-center mb-6">
				<h2 class="text-2xl font-bold text-gray-900">Statistik Prestasi</h2>
				<button 
					on:click={handleEditStatistik}
					class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
				>
					Edit Statistik
				</button>
			</div>
			
			<div class="grid grid-cols-2 md:grid-cols-5 gap-6">
				<div class="bg-red-50 p-4 rounded-lg text-center">
					<div class="text-2xl font-bold text-red-600">{statistikPrestasi.nasional || 0}</div>
					<div class="text-gray-600">Nasional</div>
				</div>
				<div class="bg-orange-50 p-4 rounded-lg text-center">
					<div class="text-2xl font-bold text-orange-600">{statistikPrestasi.provinsi || 0}</div>
					<div class="text-gray-600">Provinsi</div>
				</div>
				<div class="bg-yellow-50 p-4 rounded-lg text-center">
					<div class="text-2xl font-bold text-yellow-600">{statistikPrestasi.regional || 0}</div>
					<div class="text-gray-600">Regional</div>
				</div>
				<div class="bg-green-50 p-4 rounded-lg text-center">
					<div class="text-2xl font-bold text-green-600">{statistikPrestasi.kabupaten || 0}</div>
					<div class="text-gray-600">Kabupaten</div>
				</div>
				<div class="bg-purple-50 p-4 rounded-lg text-center">
					<div class="text-2xl font-bold text-purple-600">{statistikPrestasi.total || 0}</div>
					<div class="text-gray-600">Total</div>
				</div>
			</div>
		</div>
		
		<!-- Kategori Prestasi Section -->
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<div class="flex justify-between items-center mb-6">
				<h2 class="text-2xl font-bold text-gray-900">Kategori Prestasi</h2>
				<button 
					on:click={() => handleAddNew('kategoriPrestasi')}
					class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
				>
					<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
						<path fill-rule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clip-rule="evenodd" />
					</svg>
					Tambah Kategori
				</button>
			</div>
			
			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				{#each kategoriPrestasi as kategori, i}
					<div class="border border-gray-200 rounded-lg p-4 flex justify-between items-center">
						<div>
							<div class="text-2xl mb-1">{kategori.icon}</div>
							<h3 class="font-semibold text-gray-900">{kategori.nama}</h3>
							<div class="text-gray-600">{kategori.jumlah} Prestasi</div>
						</div>
						<div class="flex space-x-2">
							<button 
								on:click={() => handleEditKategori(i)}
								class="px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
							>
								Edit
							</button>
							<button 
								on:click={() => handleDelete('kategoriPrestasi', i)}
								class="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200"
							>
								Hapus
							</button>
						</div>
					</div>
				{:else}
					<div class="col-span-3 text-center py-8 text-gray-500">
						Belum ada kategori prestasi
					</div>
				{/each}
			</div>
		</div>
		
		<!-- Prestasi Terbaru Section -->
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<div class="flex justify-between items-center mb-6">
				<h2 class="text-2xl font-bold text-gray-900">Prestasi Terbaru</h2>
				<button 
					on:click={() => handleAddNew('prestasiTerbaru')}
					class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
				>
					<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
						<path fill-rule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clip-rule="evenodd" />
					</svg>
					Tambah Prestasi
				</button>
			</div>
			
			<div class="overflow-x-auto">
				<table class="min-w-full divide-y divide-gray-200">
					<thead class="bg-gray-50">
						<tr>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tahun</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Prestasi</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tingkat</th>
							<th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
						</tr>
					</thead>
					<tbody class="bg-white divide-y divide-gray-200">
						{#each prestasiTerbaru as item, i}
							<tr class="hover:bg-gray-50">
								<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.tahun}</td>
								<td class="px-6 py-4 text-sm font-medium text-gray-900">{item.nama}</td>
								<td class="px-6 py-4 text-sm text-gray-500 line-clamp-2 max-w-xs">{item.prestasi}</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.tingkat}</td>
								<td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
									<button 
										on:click={() => handleEditPrestasiTerbaru(i)}
										class="text-blue-600 hover:text-blue-900 mr-4"
									>
										Edit
									</button>
									<button 
										on:click={() => handleDelete('prestasiTerbaru', i)}
										class="text-red-600 hover:text-red-900"
									>
										Hapus
									</button>
								</td>
							</tr>
						{:else}
							<tr>
								<td colspan="5" class="px-6 py-4 text-center text-sm text-gray-500">
									Belum ada prestasi terbaru
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
		
		<!-- Prestasi Gemilang Section -->
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<div class="flex justify-between items-center mb-6">
				<h2 class="text-2xl font-bold text-gray-900">Prestasi Gemilang Institusi</h2>
				<button 
					on:click={() => handleAddNew('prestasiGemilang')}
					class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
				>
					<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
						<path fill-rule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clip-rule="evenodd" />
					</svg>
					Tambah Prestasi
				</button>
			</div>
			
			<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
				{#each prestasiGemilang as item, i}
					<div class="border border-gray-200 rounded-lg p-4">
						<div class="text-4xl mb-3 text-center">🏆</div>
						<div class="text-xl font-bold text-yellow-600 text-center mb-2">{item.tahun}</div>
						<h3 class="text-lg font-bold text-gray-900 text-center mb-2">{item.prestasi}</h3>
						<div class="text-gray-600 text-center mb-1">{item.pemberi}</div>
						<div class="text-sm text-gray-500 text-center">{item.keterangan}</div>
						<div class="flex justify-center mt-4 space-x-2">
							<button 
								on:click={() => handleEditPrestasiGemilang(i)}
								class="px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 text-sm"
							>
								Edit
							</button>
							<button 
								on:click={() => handleDelete('prestasiGemilang', i)}
								class="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 text-sm"
							>
								Hapus
							</button>
						</div>
					</div>
				{:else}
					<div class="col-span-3 text-center py-8 text-gray-500">
						Belum ada prestasi gemilang
					</div>
				{/each}
			</div>
		</div>
		
		<!-- Alumni Teladan Section -->
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<div class="flex justify-between items-center mb-6">
				<h2 class="text-2xl font-bold text-gray-900">Alumni Teladan</h2>
				<button 
					on:click={() => handleAddNew('alumniTeladan')}
					class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
				>
					<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
						<path fill-rule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clip-rule="evenodd" />
					</svg>
					Tambah Alumni
				</button>
			</div>
			
			<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
				{#each alumniTeladan as alumni, i}
					<div class="border border-gray-200 rounded-lg p-4">
						<div class="flex items-center mb-3">
							<div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-3">
								<span class="text-xl">👨‍🎓</span>
							</div>
							<div>
								<h3 class="font-bold text-gray-900">{alumni.nama}</h3>
								<div class="text-blue-600 text-sm">Angkatan {alumni.angkatan}</div>
							</div>
						</div>
						<div class="text-gray-700 mb-2">{alumni.profesi}</div>
						<div class="text-sm text-gray-600 italic">{alumni.pencapaian}</div>
						<div class="flex justify-end mt-3 space-x-2">
							<button 
								on:click={() => handleEditAlumni(i)}
								class="px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 text-sm"
							>
								Edit
							</button>
							<button 
								on:click={() => handleDelete('alumniTeladan', i)}
								class="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 text-sm"
							>
								Hapus
							</button>
						</div>
					</div>
				{:else}
					<div class="col-span-3 text-center py-8 text-gray-500">
						Belum ada alumni teladan
					</div>
				{/each}
			</div>
		</div>
		
		<!-- Prestasi Section -->
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<div class="flex justify-between items-center mb-6">
				<h2 class="text-2xl font-bold text-gray-900">Daftar Prestasi</h2>
				<button 
					on:click={() => handleAddNew('prestasi')}
					class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
				>
					<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
						<path fill-rule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clip-rule="evenodd" />
					</svg>
					Tambah Kategori
				</button>
			</div>
			
			{#each prestasi as item, i}
				<div class="border border-gray-200 rounded-lg p-4 mb-4">
					<div class="flex justify-between items-center mb-3">
						<h3 class="text-lg font-bold text-gray-900">{item.kategori}</h3>
						<div class="flex space-x-2">
							<button 
								on:click={() => handleEditPrestasi(i)}
								class="px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 text-sm"
							>
								Edit
							</button>
							<button 
								on:click={() => handleDelete('prestasi', i)}
								class="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 text-sm"
							>
								Hapus
							</button>
						</div>
					</div>
					<ul class="list-disc list-inside space-y-1">
						{#each item.daftar as prestasiItem}
							<li class="text-gray-700">{prestasiItem}</li>
						{/each}
					</ul>
				</div>
			{:else}
				<div class="text-center py-8 text-gray-500">
					Belum ada kategori prestasi
				</div>
			{/each}
		</div>
		
		<!-- Export Button -->
		<div class="flex justify-end">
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