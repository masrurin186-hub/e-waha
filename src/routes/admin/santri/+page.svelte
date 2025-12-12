<script>
	import { onMount } from 'svelte';
	import santriData from '$lib/data/santri.json';
	
	// Load data
	let statistikSantri = {};
	let dataPerkembangan = [];
	let asalDaerah = [];
	let prestasiTahunIni = [];
	let programUnggulan = [];
	
	// Editing states
	let editingSection = null; // 'statistikSantri', 'dataPerkembangan', 'asalDaerah', 'prestasiTahunIni', 'programUnggulan'
	let editingIndex = null;
	let isEditing = false;
	let isEditingStatistik = false;
	
	// Form data
	let formData = {};
	
	// UI states
	let saving = false;
	let saveSuccess = false;
	
	onMount(async () => {
		statistikSantri = santriData.statistikSantri || {};
		dataPerkembangan = santriData.dataPerkembangan || [];
		asalDaerah = santriData.asalDaerah || [];
		prestasiTahunIni = santriData.prestasiTahunIni || [];
		programUnggulan = santriData.programUnggulan || [];
	});
	
	// Handle edit actions for arrays
	function handleEdit(section, index) {
		editingSection = section;
		editingIndex = index;
		isEditing = true;
		
		// Load data into form
		if (section === 'dataPerkembangan') {
			formData = { ...dataPerkembangan[index] };
		} else if (section === 'asalDaerah') {
			formData = { ...asalDaerah[index] };
		} else if (section === 'prestasiTahunIni') {
			formData = { ...prestasiTahunIni[index] };
		} else if (section === 'programUnggulan') {
			formData = { ...programUnggulan[index] };
		}
	}
	
	// Handle edit actions for objects
	function handleEditObject(section) {
		editingSection = section;
		isEditing = true;
		
		if (section === 'statistikSantri') {
			isEditingStatistik = true;
			formData = { ...statistikSantri };
		}
	}
	
	// Handle delete actions
	function handleDelete(section, index) {
		if (confirm('Apakah Anda yakin ingin menghapus item ini?')) {
			if (section === 'dataPerkembangan') {
				dataPerkembangan = dataPerkembangan.filter((_, i) => i !== index);
			} else if (section === 'asalDaerah') {
				asalDaerah = asalDaerah.filter((_, i) => i !== index);
			} else if (section === 'prestasiTahunIni') {
				prestasiTahunIni = prestasiTahunIni.filter((_, i) => i !== index);
			} else if (section === 'programUnggulan') {
				programUnggulan = programUnggulan.filter((_, i) => i !== index);
			}
			saveSantriData();
		}
	}
	
	// Handle add new actions
	function handleAddNew(section) {
		editingSection = section;
		editingIndex = null;
		isEditing = true;
		isEditingStatistik = false;
		formData = getDefaultFormData(section);
	}
	
	// Get default form data based on section
	function getDefaultFormData(section) {
		if (section === 'dataPerkembangan') {
			return {
				tahun: '',
				jumlah: 0
			};
		} else if (section === 'asalDaerah') {
			return {
				daerah: '',
				jumlah: 0,
				persentase: ''
			};
		} else if (section === 'prestasiTahunIni') {
			return {
				nama: '',
				prestasi: '',
				tingkat: '',
				detail: ''
			};
		} else if (section === 'programUnggulan') {
			return {
				nama: '',
				peserta: 0,
				target: ''
			};
		}
		return {};
	}
	
	// Cancel editing
	function handleCancel() {
		isEditing = false;
		isEditingStatistik = false;
		editingSection = null;
		editingIndex = null;
		saveSuccess = false;
	}
	
	// Submit form
	async function handleSubmit() {
		// Validate required fields
		if (editingSection === 'dataPerkembangan' && (!formData.tahun || formData.jumlah === undefined)) {
			alert('Harap isi tahun dan jumlah');
			return;
		} else if (editingSection === 'asalDaerah' && (!formData.daerah || formData.jumlah === undefined)) {
			alert('Harap isi daerah dan jumlah');
			return;
		} else if (editingSection === 'prestasiTahunIni' && (!formData.nama || !formData.prestasi)) {
			alert('Harap isi nama dan prestasi');
			return;
		} else if (editingSection === 'programUnggulan' && (!formData.nama || formData.peserta === undefined)) {
			alert('Harap isi nama dan peserta');
			return;
		} else if (editingSection === 'statistikSantri') {
			// Validation for statistik done in form
		}
		
		// Update or add data
		if (editingIndex !== null) {
			// Update existing item
			if (editingSection === 'dataPerkembangan') {
				dataPerkembangan[editingIndex] = { ...formData };
			} else if (editingSection === 'asalDaerah') {
				asalDaerah[editingIndex] = { ...formData };
			} else if (editingSection === 'prestasiTahunIni') {
				prestasiTahunIni[editingIndex] = { ...formData };
			} else if (editingSection === 'programUnggulan') {
				programUnggulan[editingIndex] = { ...formData };
			}
		} else {
			// Add new item
			if (editingSection === 'dataPerkembangan') {
				dataPerkembangan = [...dataPerkembangan, { ...formData }];
			} else if (editingSection === 'asalDaerah') {
				asalDaerah = [...asalDaerah, { ...formData }];
			} else if (editingSection === 'prestasiTahunIni') {
				prestasiTahunIni = [...prestasiTahunIni, { ...formData }];
			} else if (editingSection === 'programUnggulan') {
				programUnggulan = [...programUnggulan, { ...formData }];
			}
		}
		
		await saveSantriData();
		isEditing = false;
		isEditingStatistik = false;
		editingSection = null;
		editingIndex = null;
	}
	
	// Submit object form (for statistik)
	async function handleSubmitObject() {
		if (editingSection === 'statistikSantri') {
			statistikSantri = { ...formData };
		}
		
		await saveSantriData();
		isEditing = false;
		isEditingStatistik = false;
		editingSection = null;
	}
	
	// Save data to file
	async function saveSantriData() {
		saving = true;
		saveSuccess = false;
		try {
			const dataToSave = {
				statistikSantri,
				dataPerkembangan,
				asalDaerah,
				prestasiTahunIni,
				programUnggulan
			};
			
			const response = await fetch('/admin/api/saveSantri', {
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
			console.error('Error saving santri data:', error);
			alert('Terjadi kesalahan saat menyimpan data');
		} finally {
			saving = false;
		}
	}
	
	// Export to JSON
	function exportToJson() {
		const dataToExport = {
			statistikSantri,
			dataPerkembangan,
			asalDaerah,
			prestasiTahunIni,
			programUnggulan
		};
		const jsonData = JSON.stringify(dataToExport, null, 2);
		const blob = new Blob([jsonData], { type: 'application/json' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = 'santri.json';
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
	}
</script>

<svelte:head>
	<title>Admin - Kelola Data Santri</title>
</svelte:head>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
	<div class="mb-8">
		<h1 class="text-3xl font-bold text-gray-900 mb-2">Kelola Data Santri</h1>
		<p class="text-gray-600">Kelola data statistik dan informasi santri</p>
	</div>
	
	{#if isEditing}
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<h2 class="text-2xl font-bold text-gray-900 mb-6">
				{editingIndex !== null ? 'Edit Item' : 'Tambah Item Baru'}
				{#if editingSection === 'statistikSantri'} - Statistik Santri
				{:else if editingSection === 'dataPerkembangan'} - Data Perkembangan
				{:else if editingSection === 'asalDaerah'} - Asal Daerah
				{:else if editingSection === 'prestasiTahunIni'} - Prestasi Tahun Ini
				{:else if editingSection === 'programUnggulan'} - Program Unggulan
				{/if}
			</h2>
			
			<form on:submit|preventDefault={handleSubmit} class="space-y-6">
				{#if editingSection === 'dataPerkembangan'}
					<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
						<div>
							<label for="tahun" class="block text-sm font-medium text-gray-700 mb-1">Tahun *</label>
							<input 
								type="text" 
								id="tahun" 
								bind:value={formData.tahun}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: 2024"
							/>
						</div>
						
						<div>
							<label for="jumlah" class="block text-sm font-medium text-gray-700 mb-1">Jumlah *</label>
							<input 
								type="number" 
								id="jumlah" 
								bind:value={formData.jumlah}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: 800"
							/>
						</div>
					</div>
				{:else if editingSection === 'asalDaerah'}
					<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
						<div>
							<label for="daerah" class="block text-sm font-medium text-gray-700 mb-1">Daerah *</label>
							<input 
								type="text" 
								id="daerah" 
								bind:value={formData.daerah}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: Dalam Jawa"
							/>
						</div>
						
						<div>
							<label for="jumlah" class="block text-sm font-medium text-gray-700 mb-1">Jumlah *</label>
							<input 
								type="number" 
								id="jumlah" 
								bind:value={formData.jumlah}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: 700"
							/>
						</div>
						
						<div>
							<label for="persentase" class="block text-sm font-medium text-gray-700 mb-1">Persentase</label>
							<input 
								type="text" 
								id="persentase" 
								bind:value={formData.persentase}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: 87.5%"
							/>
						</div>
					</div>
				{:else if editingSection === 'prestasiTahunIni'}
					<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
						<div>
							<label for="nama" class="block text-sm font-medium text-gray-700 mb-1">Nama *</label>
							<input 
								type="text" 
								id="nama" 
								bind:value={formData.nama}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: Tim Debat"
							/>
						</div>
						
						<div>
							<label for="tingkat" class="block text-sm font-medium text-gray-700 mb-1">Tingkat</label>
							<input 
								type="text" 
								id="tingkat" 
								bind:value={formData.tingkat}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: Nasional"
							/>
						</div>
						
						<div class="md:col-span-2">
							<label for="prestasi" class="block text-sm font-medium text-gray-700 mb-1">Prestasi *</label>
							<input 
								type="text" 
								id="prestasi" 
								bind:value={formData.prestasi}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: Juara 1 Tim Debat Tingkat Nasional"
							/>
						</div>
						
						<div class="md:col-span-2">
							<label for="detail" class="block text-sm font-medium text-gray-700 mb-1">Detail</label>
							<textarea 
								id="detail" 
								bind:value={formData.detail}
								rows="3"
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: Di UIN Siber Syekh Nurjati Cirebon"
							></textarea>
						</div>
					</div>
				{:else if editingSection === 'programUnggulan'}
					<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
						<div>
							<label for="nama" class="block text-sm font-medium text-gray-700 mb-1">Nama Program *</label>
							<input 
								type="text" 
								id="nama" 
								bind:value={formData.nama}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: Bahasa Arab"
							/>
						</div>
						
						<div>
							<label for="peserta" class="block text-sm font-medium text-gray-700 mb-1">Jumlah Peserta *</label>
							<input 
								type="number" 
								id="peserta" 
								bind:value={formData.peserta}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: 1250"
							/>
						</div>
						
						<div>
							<label for="target" class="block text-sm font-medium text-gray-700 mb-1">Target</label>
							<input 
								type="text" 
								id="target" 
								bind:value={formData.target}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: Percakapan Aktif"
							/>
						</div>
					</div>
				{:else if editingSection === 'statistikSantri' && isEditingStatistik}
					<div class="grid grid-cols-1 md:grid-cols-5 gap-6">
						<div>
							<label for="total" class="block text-sm font-medium text-gray-700 mb-1">Total Santri</label>
							<input 
								type="number" 
								id="total" 
								bind:value={formData.total}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: 800"
							/>
						</div>
						
						<div>
							<label for="mi" class="block text-sm font-medium text-gray-700 mb-1">MI</label>
							<input 
								type="number" 
								id="mi" 
								bind:value={formData.mi}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: 0"
							/>
						</div>
						
						<div>
							<label for="mts" class="block text-sm font-medium text-gray-700 mb-1">MTs</label>
							<input 
								type="number" 
								id="mts" 
								bind:value={formData.mts}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: 500"
							/>
						</div>
						
						<div>
							<label for="ma" class="block text-sm font-medium text-gray-700 mb-1">MA</label>
							<input 
								type="number" 
								id="ma" 
								bind:value={formData.ma}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: 300"
							/>
						</div>
						
						<div>
							<label for="tahfidz" class="block text-sm font-medium text-gray-700 mb-1">Tahfidz</label>
							<input 
								type="number" 
								id="tahfidz" 
								bind:value={formData.tahfidz}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: 0"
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
		<!-- Statistik Santri Section -->
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<div class="flex justify-between items-center mb-6">
				<h2 class="text-2xl font-bold text-gray-900">Statistik Santri</h2>
				<button 
					on:click={() => handleEditObject('statistikSantri')}
					class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
				>
					<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
						<path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
					</svg>
					Edit Statistik
				</button>
			</div>
			
			<div class="grid grid-cols-1 md:grid-cols-5 gap-6">
				<div class="bg-gradient-to-b from-purple-50 to-blue-50 p-6 rounded-xl shadow text-center">
					<div class="text-3xl font-bold text-purple-600 mb-2">{statistikSantri.total || 0}</div>
					<div class="text-gray-600">Total Santri</div>
				</div>
				<div class="bg-gradient-to-b from-purple-50 to-blue-50 p-6 rounded-xl shadow text-center">
					<div class="text-3xl font-bold text-orange-600 mb-2">{statistikSantri.mi || 0}</div>
					<div class="text-gray-600">MI</div>
				</div>
				<div class="bg-gradient-to-b from-purple-50 to-blue-50 p-6 rounded-xl shadow text-center">
					<div class="text-3xl font-bold text-orange-600 mb-2">{statistikSantri.mts || 0}</div>
					<div class="text-gray-600">MTs</div>
				</div>
				<div class="bg-gradient-to-b from-purple-50 to-blue-50 p-6 rounded-xl shadow text-center">
					<div class="text-3xl font-bold text-red-600 mb-2">{statistikSantri.ma || 0}</div>
					<div class="text-gray-600">MA</div>
				</div>
				<div class="bg-gradient-to-b from-purple-50 to-blue-50 p-6 rounded-xl shadow text-center">
					<div class="text-3xl font-bold text-red-600 mb-2">{statistikSantri.tahfidz || 0}</div>
					<div class="text-gray-600">Tahfidz</div>
				</div>
			</div>
		</div>
		
		<!-- Data Perkembangan Section -->
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<div class="flex justify-between items-center mb-6">
				<h2 class="text-2xl font-bold text-gray-900">Data Perkembangan</h2>
				<button 
					on:click={() => handleAddNew('dataPerkembangan')}
					class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
				>
					<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
						<path fill-rule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clip-rule="evenodd" />
					</svg>
					Tambah Data
				</button>
			</div>
			
			<div class="overflow-x-auto">
				<table class="min-w-full divide-y divide-gray-200">
					<thead class="bg-gray-50">
						<tr>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tahun</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Jumlah</th>
							<th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
						</tr>
					</thead>
					<tbody class="bg-white divide-y divide-gray-200">
						{#each dataPerkembangan as data, index}
							<tr class="hover:bg-gray-50">
								<td class="px-6 py-4 whitespace-nowrap">
									<div class="text-sm font-medium text-gray-900">{data.tahun}</div>
								</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{data.jumlah}</td>
								<td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
									<button 
										on:click={() => handleEdit('dataPerkembangan', index)}
										class="text-blue-600 hover:text-blue-900 mr-4"
									>
										Edit
									</button>
									<button 
										on:click={() => handleDelete('dataPerkembangan', index)}
										class="text-red-600 hover:text-red-900"
									>
										Hapus
									</button>
								</td>
							</tr>
						{:else}
							<tr>
								<td colspan="3" class="px-6 py-4 text-center text-sm text-gray-500">
									Belum ada data perkembangan. Klik "Tambah Data" untuk menambahkan.
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
		
		<!-- Asal Daerah Section -->
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<div class="flex justify-between items-center mb-6">
				<h2 class="text-2xl font-bold text-gray-900">Asal Daerah</h2>
				<button 
					on:click={() => handleAddNew('asalDaerah')}
					class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
				>
					<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
						<path fill-rule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clip-rule="evenodd" />
					</svg>
					Tambah Daerah
				</button>
			</div>
			
			<div class="overflow-x-auto">
				<table class="min-w-full divide-y divide-gray-200">
					<thead class="bg-gray-50">
						<tr>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Daerah</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Jumlah</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Persentase</th>
							<th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
						</tr>
					</thead>
					<tbody class="bg-white divide-y divide-gray-200">
						{#each asalDaerah as daerah, index}
							<tr class="hover:bg-gray-50">
								<td class="px-6 py-4 whitespace-nowrap">
									<div class="text-sm font-medium text-gray-900">{daerah.daerah}</div>
								</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{daerah.jumlah}</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{daerah.persentase}</td>
								<td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
									<button 
										on:click={() => handleEdit('asalDaerah', index)}
										class="text-blue-600 hover:text-blue-900 mr-4"
									>
										Edit
									</button>
									<button 
										on:click={() => handleDelete('asalDaerah', index)}
										class="text-red-600 hover:text-red-900"
									>
										Hapus
									</button>
								</td>
							</tr>
						{:else}
							<tr>
								<td colspan="4" class="px-6 py-4 text-center text-sm text-gray-500">
									Belum ada data asal daerah. Klik "Tambah Daerah" untuk menambahkan.
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
		
		<!-- Prestasi Tahun Ini Section -->
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<div class="flex justify-between items-center mb-6">
				<h2 class="text-2xl font-bold text-gray-900">Prestasi Tahun Ini</h2>
				<button 
					on:click={() => handleAddNew('prestasiTahunIni')}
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
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Prestasi</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tingkat</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Detail</th>
							<th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
						</tr>
					</thead>
					<tbody class="bg-white divide-y divide-gray-200">
						{#each prestasiTahunIni as prestasi, index}
							<tr class="hover:bg-gray-50">
								<td class="px-6 py-4 whitespace-nowrap">
									<div class="text-sm font-medium text-gray-900">{prestasi.nama}</div>
								</td>
								<td class="px-6 py-4 text-sm text-gray-500 max-w-md">{prestasi.prestasi}</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{prestasi.tingkat}</td>
								<td class="px-6 py-4 text-sm text-gray-500 max-w-md">{prestasi.detail}</td>
								<td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
									<button 
										on:click={() => handleEdit('prestasiTahunIni', index)}
										class="text-blue-600 hover:text-blue-900 mr-4"
									>
										Edit
									</button>
									<button 
										on:click={() => handleDelete('prestasiTahunIni', index)}
										class="text-red-600 hover:text-red-900"
									>
										Hapus
									</button>
								</td>
							</tr>
						{:else}
							<tr>
								<td colspan="5" class="px-6 py-4 text-center text-sm text-gray-500">
									Belum ada prestasi tahun ini. Klik "Tambah Prestasi" untuk menambahkan.
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
		
		<!-- Program Unggulan Section -->
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<div class="flex justify-between items-center mb-6">
				<h2 class="text-2xl font-bold text-gray-900">Program Unggulan</h2>
				<button 
					on:click={() => handleAddNew('programUnggulan')}
					class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
				>
					<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
						<path fill-rule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clip-rule="evenodd" />
					</svg>
					Tambah Program
				</button>
			</div>
			
			<div class="overflow-x-auto">
				<table class="min-w-full divide-y divide-gray-200">
					<thead class="bg-gray-50">
						<tr>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Program</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Peserta</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Target</th>
							<th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
						</tr>
					</thead>
					<tbody class="bg-white divide-y divide-gray-200">
						{#each programUnggulan as program, index}
							<tr class="hover:bg-gray-50">
								<td class="px-6 py-4 whitespace-nowrap">
									<div class="text-sm font-medium text-gray-900">{program.nama}</div>
								</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{program.peserta}</td>
								<td class="px-6 py-4 text-sm text-gray-500 max-w-md">{program.target}</td>
								<td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
									<button 
										on:click={() => handleEdit('programUnggulan', index)}
										class="text-blue-600 hover:text-blue-900 mr-4"
									>
										Edit
									</button>
									<button 
										on:click={() => handleDelete('programUnggulan', index)}
										class="text-red-600 hover:text-red-900"
									>
										Hapus
									</button>
								</td>
							</tr>
						{:else}
							<tr>
								<td colspan="4" class="px-6 py-4 text-center text-sm text-gray-500">
									Belum ada program unggulan. Klik "Tambah Program" untuk menambahkan.
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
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