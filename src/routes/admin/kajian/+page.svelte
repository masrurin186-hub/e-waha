<script>
	import { onMount } from 'svelte';
	import kajianData from '$lib/data/kajian.json';
	
	// Load data
	let kajianRutin = [];
	let kitabUtama = [];
	let metodePembelajaran = [];
	let programKhusus = [];
	
	// Editing states
	let editingSection = null; // 'kajianRutin', 'kitabUtama', 'metodePembelajaran', 'programKhusus'
	let editingIndex = null;
	let isEditing = false;
	
	// Form data
	let formData = {};
	
	// UI states
	let saving = false;
	let saveSuccess = false;
	
	onMount(async () => {
		kajianRutin = kajianData.kajianRutin || [];
		kitabUtama = kajianData.kitabUtama || [];
		metodePembelajaran = kajianData.metodePembelajaran || [];
		programKhusus = kajianData.programKhusus || [];
	});
	
	// Handle edit actions
	function handleEdit(section, index) {
		editingSection = section;
		editingIndex = index;
		isEditing = true;
		
		// Load data into form
		if (section === 'kajianRutin') {
			formData = { ...kajianRutin[index] };
		} else if (section === 'kitabUtama') {
			formData = { ...kitabUtama[index] };
		} else if (section === 'metodePembelajaran') {
			formData = { ...metodePembelajaran[index] };
		} else if (section === 'programKhusus') {
			formData = { ...programKhusus[index] };
		}
	}
	
	// Handle delete actions
	function handleDelete(section, index) {
		if (confirm('Apakah Anda yakin ingin menghapus item ini?')) {
			if (section === 'kajianRutin') {
				kajianRutin = kajianRutin.filter((_, i) => i !== index);
			} else if (section === 'kitabUtama') {
				kitabUtama = kitabUtama.filter((_, i) => i !== index);
			} else if (section === 'metodePembelajaran') {
				metodePembelajaran = metodePembelajaran.filter((_, i) => i !== index);
			} else if (section === 'programKhusus') {
				programKhusus = programKhusus.filter((_, i) => i !== index);
			}
			saveKajianData();
		}
	}
	
	// Handle add new actions
	function handleAddNew(section) {
		editingSection = section;
		editingIndex = null;
		isEditing = true;
		formData = getDefaultFormData(section);
	}
	
	// Get default form data based on section
	function getDefaultFormData(section) {
		if (section === 'kajianRutin') {
			return {
				nama: '',
				pengajar: '',
				waktu: '',
				tingkat: 'Dasar',
				deskripsi: '',
				peserta: ''
			};
		} else if (section === 'kitabUtama') {
			return {
				nama: '',
				bidang: '',
				tingkat: 'Dasar'
			};
		} else if (section === 'metodePembelajaran') {
			return {
				metode: '',
				deskripsi: '',
				icon: ''
			};
		} else if (section === 'programKhusus') {
			return {
				nama: '',
				durasi: '',
				target: '',
				peserta: ''
			};
		}
		return {};
	}
	
	// Cancel editing
	function handleCancel() {
		isEditing = false;
		editingSection = null;
		editingIndex = null;
		saveSuccess = false;
	}
	
	// Submit form
	async function handleSubmit() {
		// Validate required fields
		if (editingSection === 'kajianRutin' && (!formData.nama || !formData.pengajar)) {
			alert('Harap isi nama kajian dan pengajar');
			return;
		} else if (editingSection === 'kitabUtama' && (!formData.nama || !formData.bidang)) {
			alert('Harap isi nama kitab dan bidang');
			return;
		} else if (editingSection === 'metodePembelajaran' && (!formData.metode || !formData.deskripsi)) {
			alert('Harap isi metode dan deskripsi');
			return;
		} else if (editingSection === 'programKhusus' && (!formData.nama || !formData.durasi)) {
			alert('Harap isi nama program dan durasi');
			return;
		}
		
		// Update or add data
		if (editingIndex !== null) {
			// Update existing item
			if (editingSection === 'kajianRutin') {
				kajianRutin[editingIndex] = { ...formData };
			} else if (editingSection === 'kitabUtama') {
				kitabUtama[editingIndex] = { ...formData };
			} else if (editingSection === 'metodePembelajaran') {
				metodePembelajaran[editingIndex] = { ...formData };
			} else if (editingSection === 'programKhusus') {
				programKhusus[editingIndex] = { ...formData };
			}
		} else {
			// Add new item
			if (editingSection === 'kajianRutin') {
				kajianRutin = [...kajianRutin, { ...formData }];
			} else if (editingSection === 'kitabUtama') {
				kitabUtama = [...kitabUtama, { ...formData }];
			} else if (editingSection === 'metodePembelajaran') {
				metodePembelajaran = [...metodePembelajaran, { ...formData }];
			} else if (editingSection === 'programKhusus') {
				programKhusus = [...programKhusus, { ...formData }];
			}
		}
		
		await saveKajianData();
		isEditing = false;
		editingSection = null;
		editingIndex = null;
	}
	
	// Save data to file
	async function saveKajianData() {
		saving = true;
		saveSuccess = false;
		try {
			const dataToSave = {
				kajianRutin,
				kitabUtama,
				metodePembelajaran,
				programKhusus
			};
			
			const response = await fetch('/admin/api/saveKajian', {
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
			console.error('Error saving kajian data:', error);
			alert('Terjadi kesalahan saat menyimpan data');
		} finally {
			saving = false;
		}
	}
	
	// Export to JSON
	function exportToJson() {
		const dataToExport = {
			kajianRutin,
			kitabUtama,
			metodePembelajaran,
			programKhusus
		};
		const jsonData = JSON.stringify(dataToExport, null, 2);
		const blob = new Blob([jsonData], { type: 'application/json' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = 'kajian.json';
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
	}
	
	// Get tingkat color (copied from kajian page)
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
	<title>Admin - Kelola Data Kajian</title>
</svelte:head>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
	<div class="mb-8">
		<h1 class="text-3xl font-bold text-gray-900 mb-2">Kelola Data Kajian</h1>
		<p class="text-gray-600">Kelola data kajian kitab untuk halaman kajian</p>
	</div>
	
	{#if isEditing}
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<h2 class="text-2xl font-bold text-gray-900 mb-6">
				{editingIndex !== null ? 'Edit Item' : 'Tambah Item Baru'}
				{#if editingSection === 'kajianRutin'} - Kajian Rutin
				{:else if editingSection === 'kitabUtama'} - Kitab Utama
				{:else if editingSection === 'metodePembelajaran'} - Metode Pembelajaran
				{:else if editingSection === 'programKhusus'} - Program Khusus
				{/if}
			</h2>
			
			<form on:submit|preventDefault={handleSubmit} class="space-y-6">
				{#if editingSection === 'kajianRutin'}
					<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
						<div>
							<label for="nama" class="block text-sm font-medium text-gray-700 mb-1">Nama Kajian *</label>
							<input 
								type="text" 
								id="nama" 
								bind:value={formData.nama}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan nama kajian"
							/>
						</div>
						
						<div>
							<label for="pengajar" class="block text-sm font-medium text-gray-700 mb-1">Pengajar *</label>
							<input 
								type="text" 
								id="pengajar" 
								bind:value={formData.pengajar}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan nama pengajar"
							/>
						</div>
						
						<div>
							<label for="waktu" class="block text-sm font-medium text-gray-700 mb-1">Waktu</label>
							<input 
								type="text" 
								id="waktu" 
								bind:value={formData.waktu}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: Senin, Rabu, Jumat - 08:00-09:30"
							/>
						</div>
						
						<div>
							<label for="tingkat" class="block text-sm font-medium text-gray-700 mb-1">Tingkat</label>
							<select 
								id="tingkat" 
								bind:value={formData.tingkat}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
							>
								<option value="Dasar">Dasar</option>
								<option value="Menengah">Menengah</option>
								<option value="Lanjut">Lanjut</option>
								<option value="Menengah-Lanjut">Menengah-Lanjut</option>
								<option value="Semua Tingkat">Semua Tingkat</option>
								<option value="Semua">Semua</option>
							</select>
						</div>
						
						<div class="md:col-span-2">
							<label for="deskripsi" class="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
							<textarea 
								id="deskripsi" 
								bind:value={formData.deskripsi}
								rows="3"
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan deskripsi kajian"
							></textarea>
						</div>
						
						<div class="md:col-span-2">
							<label for="peserta" class="block text-sm font-medium text-gray-700 mb-1">Peserta</label>
							<input 
								type="text" 
								id="peserta" 
								bind:value={formData.peserta}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: Santri MA dan Pengajar"
							/>
						</div>
					</div>
				{:else if editingSection === 'kitabUtama'}
					<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
						<div>
							<label for="nama" class="block text-sm font-medium text-gray-700 mb-1">Nama Kitab *</label>
							<input 
								type="text" 
								id="nama" 
								bind:value={formData.nama}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan nama kitab"
							/>
						</div>
						
						<div>
							<label for="bidang" class="block text-sm font-medium text-gray-700 mb-1">Bidang *</label>
							<input 
								type="text" 
								id="bidang" 
								bind:value={formData.bidang}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: Tafsir, Hadits, Fiqh"
							/>
						</div>
						
						<div>
							<label for="tingkat" class="block text-sm font-medium text-gray-700 mb-1">Tingkat</label>
							<select 
								id="tingkat" 
								bind:value={formData.tingkat}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
							>
								<option value="Dasar">Dasar</option>
								<option value="Menengah">Menengah</option>
								<option value="Lanjut">Lanjut</option>
								<option value="Menengah-Lanjut">Menengah-Lanjut</option>
								<option value="Semua Tingkat">Semua Tingkat</option>
								<option value="Semua">Semua</option>
							</select>
						</div>
					</div>
				{:else if editingSection === 'metodePembelajaran'}
					<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
						<div>
							<label for="metode" class="block text-sm font-medium text-gray-700 mb-1">Metode *</label>
							<input 
								type="text" 
								id="metode" 
								bind:value={formData.metode}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan nama metode"
							/>
						</div>
						
						<div>
							<label for="icon" class="block text-sm font-medium text-gray-700 mb-1">Icon Emoji</label>
							<input 
								type="text" 
								id="icon" 
								bind:value={formData.icon}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: 👨‍🎓"
							/>
						</div>
						
						<div class="md:col-span-3">
							<label for="deskripsi" class="block text-sm font-medium text-gray-700 mb-1">Deskripsi *</label>
							<textarea 
								id="deskripsi" 
								bind:value={formData.deskripsi}
								rows="3"
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan deskripsi metode"
							></textarea>
						</div>
					</div>
				{:else if editingSection === 'programKhusus'}
					<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
						<div>
							<label for="nama" class="block text-sm font-medium text-gray-700 mb-1">Nama Program *</label>
							<input 
								type="text" 
								id="nama" 
								bind:value={formData.nama}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan nama program"
							/>
						</div>
						
						<div>
							<label for="durasi" class="block text-sm font-medium text-gray-700 mb-1">Durasi *</label>
							<input 
								type="text" 
								id="durasi" 
								bind:value={formData.durasi}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: 3 Bulan"
							/>
						</div>
						
						<div class="md:col-span-2">
							<label for="target" class="block text-sm font-medium text-gray-700 mb-1">Target</label>
							<textarea 
								id="target" 
								bind:value={formData.target}
								rows="2"
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Masukkan target program"
							></textarea>
						</div>
						
						<div class="md:col-span-2">
							<label for="peserta" class="block text-sm font-medium text-gray-700 mb-1">Peserta</label>
							<input 
								type="text" 
								id="peserta" 
								bind:value={formData.peserta}
								class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								placeholder="Contoh: Santri Baru"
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
		<!-- Kajian Rutin Section -->
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<div class="flex justify-between items-center mb-6">
				<h2 class="text-2xl font-bold text-gray-900">Kajian Rutin</h2>
				<button 
					on:click={() => handleAddNew('kajianRutin')}
					class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
				>
					<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
						<path fill-rule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clip-rule="evenodd" />
					</svg>
					Tambah Kajian
				</button>
			</div>
			
			<div class="overflow-x-auto">
				<table class="min-w-full divide-y divide-gray-200">
					<thead class="bg-gray-50">
						<tr>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama Kajian</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pengajar</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Waktu</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tingkat</th>
							<th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
						</tr>
					</thead>
					<tbody class="bg-white divide-y divide-gray-200">
						{#each kajianRutin as kajian, index}
							<tr class="hover:bg-gray-50">
								<td class="px-6 py-4 whitespace-nowrap">
									<div class="text-sm font-medium text-gray-900">{kajian.nama}</div>
								</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{kajian.pengajar}</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{kajian.waktu}</td>
								<td class="px-6 py-4 whitespace-nowrap">
									<span class="{getTingkatColor(kajian.tingkat)} px-2 py-1 rounded-full text-xs font-semibold">
										{kajian.tingkat}
									</span>
								</td>
								<td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
									<button 
										on:click={() => handleEdit('kajianRutin', index)}
										class="text-blue-600 hover:text-blue-900 mr-4"
									>
										Edit
									</button>
									<button 
										on:click={() => handleDelete('kajianRutin', index)}
										class="text-red-600 hover:text-red-900"
									>
										Hapus
									</button>
								</td>
							</tr>
						{:else}
							<tr>
								<td colspan="5" class="px-6 py-4 text-center text-sm text-gray-500">
									Belum ada kajian rutin. Klik "Tambah Kajian" untuk menambahkan.
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
		
		<!-- Kitab Utama Section -->
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<div class="flex justify-between items-center mb-6">
				<h2 class="text-2xl font-bold text-gray-900">Kitab Utama</h2>
				<button 
					on:click={() => handleAddNew('kitabUtama')}
					class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
				>
					<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
						<path fill-rule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clip-rule="evenodd" />
					</svg>
					Tambah Kitab
				</button>
			</div>
			
			<div class="overflow-x-auto">
				<table class="min-w-full divide-y divide-gray-200">
					<thead class="bg-gray-50">
						<tr>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama Kitab</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Bidang</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tingkat</th>
							<th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
						</tr>
					</thead>
					<tbody class="bg-white divide-y divide-gray-200">
						{#each kitabUtama as kitab, index}
							<tr class="hover:bg-gray-50">
								<td class="px-6 py-4 whitespace-nowrap">
									<div class="text-sm font-medium text-gray-900">{kitab.nama}</div>
								</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{kitab.bidang}</td>
								<td class="px-6 py-4 whitespace-nowrap">
									<span class="{getTingkatColor(kitab.tingkat)} px-2 py-1 rounded-full text-xs font-semibold">
										{kitab.tingkat}
									</span>
								</td>
								<td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
									<button 
										on:click={() => handleEdit('kitabUtama', index)}
										class="text-blue-600 hover:text-blue-900 mr-4"
									>
										Edit
									</button>
									<button 
										on:click={() => handleDelete('kitabUtama', index)}
										class="text-red-600 hover:text-red-900"
									>
										Hapus
									</button>
								</td>
							</tr>
						{:else}
							<tr>
								<td colspan="4" class="px-6 py-4 text-center text-sm text-gray-500">
									Belum ada kitab utama. Klik "Tambah Kitab" untuk menambahkan.
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
		
		<!-- Metode Pembelajaran Section -->
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<div class="flex justify-between items-center mb-6">
				<h2 class="text-2xl font-bold text-gray-900">Metode Pembelajaran</h2>
				<button 
					on:click={() => handleAddNew('metodePembelajaran')}
					class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
				>
					<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
						<path fill-rule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clip-rule="evenodd" />
					</svg>
					Tambah Metode
				</button>
			</div>
			
			<div class="overflow-x-auto">
				<table class="min-w-full divide-y divide-gray-200">
					<thead class="bg-gray-50">
						<tr>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Metode</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Icon</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Deskripsi</th>
							<th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
						</tr>
					</thead>
					<tbody class="bg-white divide-y divide-gray-200">
						{#each metodePembelajaran as metode, index}
							<tr class="hover:bg-gray-50">
								<td class="px-6 py-4 whitespace-nowrap">
									<div class="text-sm font-medium text-gray-900">{metode.metode}</div>
								</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{metode.icon}</td>
								<td class="px-6 py-4 text-sm text-gray-500 max-w-md">{metode.deskripsi}</td>
								<td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
									<button 
										on:click={() => handleEdit('metodePembelajaran', index)}
										class="text-blue-600 hover:text-blue-900 mr-4"
									>
										Edit
									</button>
									<button 
										on:click={() => handleDelete('metodePembelajaran', index)}
										class="text-red-600 hover:text-red-900"
									>
										Hapus
									</button>
								</td>
							</tr>
						{:else}
							<tr>
								<td colspan="4" class="px-6 py-4 text-center text-sm text-gray-500">
									Belum ada metode pembelajaran. Klik "Tambah Metode" untuk menambahkan.
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
		
		<!-- Program Khusus Section -->
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<div class="flex justify-between items-center mb-6">
				<h2 class="text-2xl font-bold text-gray-900">Program Khusus</h2>
				<button 
					on:click={() => handleAddNew('programKhusus')}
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
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama Program</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Durasi</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Target</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Peserta</th>
							<th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
						</tr>
					</thead>
					<tbody class="bg-white divide-y divide-gray-200">
						{#each programKhusus as program, index}
							<tr class="hover:bg-gray-50">
								<td class="px-6 py-4 whitespace-nowrap">
									<div class="text-sm font-medium text-gray-900">{program.nama}</div>
								</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{program.durasi}</td>
								<td class="px-6 py-4 text-sm text-gray-500 max-w-md">{program.target}</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{program.peserta}</td>
								<td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
									<button 
										on:click={() => handleEdit('programKhusus', index)}
										class="text-blue-600 hover:text-blue-900 mr-4"
									>
										Edit
									</button>
									<button 
										on:click={() => handleDelete('programKhusus', index)}
										class="text-red-600 hover:text-red-900"
									>
										Hapus
									</button>
								</td>
							</tr>
						{:else}
							<tr>
								<td colspan="5" class="px-6 py-4 text-center text-sm text-gray-500">
									Belum ada program khusus. Klik "Tambah Program" untuk menambahkan.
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