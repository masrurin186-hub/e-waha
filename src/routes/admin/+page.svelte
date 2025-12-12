<script>
	import { onMount } from 'svelte';
	import articlesData from '$lib/articles.json';
	
	let articles = [];
	let editingArticle = null;
	let isEditing = false;
	let formData = {
		id: null,
		judul: '',
		kategori: 'Pengumuman',
		tanggal: '',
		gambar: '', // This will now store the image path
		ringkasan: '',
		konten: ''
	};
	
	let saving = false;
	let saveSuccess = false;
	let selectedFile = null;
	let imagePreview = null;
	
	const kategoriOptions = ['Pengumuman', 'Prestasi', 'Fasilitas', 'Program', 'Sosial', 'Kerjasama'];
	
	onMount(async () => {
		articles = articlesData;
	});
	
	function handleEdit(article) {
		editingArticle = article;
		isEditing = true;
		formData = { ...article };
		// Check if the image is from /images/ directory
		imagePreview = article.gambar.startsWith('/images/') ? article.gambar : null;
		selectedFile = null;
	}
	
	function handleDelete(id) {
		if (confirm('Apakah Anda yakin ingin menghapus artikel ini?')) {
			articles = articles.filter(article => article.id !== id);
			saveArticles();
		}
	}
	
	function handleAddNew() {
		editingArticle = null;
		isEditing = true;
		formData = {
			id: null,
			judul: '',
			kategori: 'Pengumuman',
			tanggal: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
			gambar: '',
			ringkasan: '',
			konten: ''
		};
		imagePreview = null;
		selectedFile = null;
	}
	
	function handleCancel() {
		isEditing = false;
		editingArticle = null;
		saveSuccess = false;
		imagePreview = null;
		selectedFile = null;
	}
	
	function handleFileChange(event) {
		selectedFile = event.target.files[0];
		if (selectedFile) {
			const reader = new FileReader();
			reader.onload = (e) => {
				imagePreview = e.target.result;
			};
			reader.readAsDataURL(selectedFile);
		}
	}
	
	async function handleSubmit() {
		if (!formData.judul || !formData.ringkasan || !formData.konten) {
			alert('Harap isi semua field yang diperlukan');
			return;
		}
		
		// Handle file upload if a new file is selected
		if (selectedFile) {
			try {
				const formDataObj = new FormData();
				formDataObj.append('file', selectedFile);
				
				const response = await fetch('/admin/api/upload', {
					method: 'POST',
					body: formDataObj
				});
				
				const result = await response.json();
				
				if (result.success) {
					formData.gambar = result.path;
				} else {
					alert('Gagal mengunggah gambar: ' + result.message);
					return;
				}
			} catch (error) {
				console.error('Error uploading file:', error);
				alert('Terjadi kesalahan saat mengunggah gambar');
				return;
			}
		}
		
		if (editingArticle) {
			// Update existing article
			const index = articles.findIndex(a => a.id === formData.id);
			if (index !== -1) {
				articles[index] = { ...formData };
			}
		} else {
			// Add new article
			const newId = articles.length > 0 ? Math.max(...articles.map(a => a.id)) + 1 : 1;
			articles = [...articles, { ...formData, id: newId }];
		}
		
		await saveArticles();
		isEditing = false;
		editingArticle = null;
		imagePreview = null;
		selectedFile = null;
	}
	
	async function saveArticles() {
		saving = true;
		saveSuccess = false;
		try {
			const response = await fetch('/admin/api/saveArticles', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify(articles)
			});
			
			const result = await response.json();
			
			if (result.success) {
				saveSuccess = true;
				// Hide success message after 3 seconds
				setTimeout(() => {
					saveSuccess = false;
				}, 3000);
			} else {
				alert('Gagal menyimpan artikel: ' + result.message);
			}
		} catch (error) {
			console.error('Error saving articles:', error);
			alert('Terjadi kesalahan saat menyimpan artikel');
		} finally {
			saving = false;
		}
	}
	
	function exportToJson() {
		const jsonData = JSON.stringify(articles, null, 2);
		const blob = new Blob([jsonData], { type: 'application/json' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = 'articles.json';
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
	}
</script>

<svelte:head>
	<title>Admin - Kelola Artikel</title>
</svelte:head>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
	<div class="mb-8">
		<h1 class="text-3xl font-bold text-gray-900 mb-2">Kelola Artikel</h1>
		<p class="text-gray-600">Kelola artikel untuk halaman info terbaru</p>
	</div>
	
	{#if isEditing}
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<h2 class="text-2xl font-bold text-gray-900 mb-6">
				{editingArticle ? 'Edit Artikel' : 'Tambah Artikel Baru'}
			</h2>
			
			<form on:submit|preventDefault={handleSubmit} class="space-y-6">
				<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
					<div>
						<label for="judul" class="block text-sm font-medium text-gray-700 mb-1">Judul *</label>
						<input 
							type="text" 
							id="judul" 
							bind:value={formData.judul}
							class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
							placeholder="Masukkan judul artikel"
						/>
					</div>
					
					<div>
						<label for="kategori" class="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
						<select 
							id="kategori" 
							bind:value={formData.kategori}
							class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
						>
							{#each kategoriOptions as kategori}
								<option value={kategori}>{kategori}</option>
							{/each}
						</select>
					</div>
					
					<div>
						<label for="tanggal" class="block text-sm font-medium text-gray-700 mb-1">Tanggal</label>
						<input 
							type="text" 
							id="tanggal" 
							bind:value={formData.tanggal}
							class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
							placeholder="Contoh: 15 Januari 2025"
						/>
					</div>
					
					<div>
						<label for="gambar" class="block text-sm font-medium text-gray-700 mb-1">Gambar Artikel</label>
						<div class="flex items-start space-x-4">
							{#if imagePreview}
								<div class="flex-shrink-0">
									<img 
										src={imagePreview} 
										alt="Preview" 
										class="h-16 w-16 object-cover rounded-lg border border-gray-300"
									/>
								</div>
							{:else if editingArticle && editingArticle.gambar && editingArticle.gambar.startsWith('/images/')}
								<div class="flex-shrink-0">
									<img 
										src={editingArticle.gambar} 
										alt="Current" 
										class="h-16 w-16 object-cover rounded-lg border border-gray-300"
									/>
								</div>
							{/if}
							<div class="flex-1">
								<input 
									type="file" 
									id="gambar"
									accept="image/*"
									on:change={handleFileChange}
									class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								/>
								{#if editingArticle && editingArticle.gambar && !selectedFile}
									<p class="mt-1 text-sm text-gray-500">
										Gambar saat ini: {editingArticle.gambar}
									</p>
								{/if}
							</div>
						</div>
					</div>
				</div>
				
				<div>
					<label for="ringkasan" class="block text-sm font-medium text-gray-700 mb-1">Ringkasan *</label>
					<textarea 
						id="ringkasan" 
						bind:value={formData.ringkasan}
						rows="3"
						class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
						placeholder="Masukkan ringkasan artikel"
					></textarea>
				</div>
				
				<div>
					<label for="konten" class="block text-sm font-medium text-gray-700 mb-1">Konten *</label>
					<textarea 
						id="konten" 
						bind:value={formData.konten}
						rows="6"
						class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
						placeholder="Masukkan konten lengkap artikel"
					></textarea>
				</div>
				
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
								Simpan Artikel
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
		<div class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<div class="flex justify-between items-center mb-6">
				<h2 class="text-2xl font-bold text-gray-900">Daftar Artikel</h2>
				<button 
					on:click={handleAddNew}
					class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
				>
					<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
						<path fill-rule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clip-rule="evenodd" />
					</svg>
					Tambah Artikel
				</button>
			</div>
			
			<div class="overflow-x-auto">
				<table class="min-w-full divide-y divide-gray-200">
					<thead class="bg-gray-50">
						<tr>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Judul</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kategori</th>
							<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tanggal</th>
							<th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
						</tr>
					</thead>
					<tbody class="bg-white divide-y divide-gray-200">
						{#each articles as article}
							<tr class="hover:bg-gray-50">
								<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{article.id}</td>
								<td class="px-6 py-4 text-sm font-medium text-gray-900 line-clamp-2 max-w-xs">{article.judul}</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
									<span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
										{article.kategori === 'Pengumuman' && 'bg-blue-100 text-blue-800' ||
										article.kategori === 'Prestasi' && 'bg-yellow-100 text-yellow-800' ||
										article.kategori === 'Fasilitas' && 'bg-green-100 text-green-800' ||
										article.kategori === 'Program' && 'bg-purple-100 text-purple-800' ||
										article.kategori === 'Sosial' && 'bg-red-100 text-red-800' ||
										article.kategori === 'Kerjasama' && 'bg-indigo-100 text-indigo-800' ||
										'bg-gray-100 text-gray-800'}">
										{article.kategori}
									</span>
								</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{article.tanggal}</td>
								<td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
									<button 
										on:click={() => handleEdit(article)}
										class="text-blue-600 hover:text-blue-900 mr-4"
									>
										Edit
									</button>
									<button 
										on:click={() => handleDelete(article.id)}
										class="text-red-600 hover:text-red-900"
									>
										Hapus
									</button>
								</td>
							</tr>
						{:else}
							<tr>
								<td colspan="5" class="px-6 py-4 text-center text-sm text-gray-500">
									Belum ada artikel. Klik "Tambah Artikel" untuk membuat artikel baru.
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
			
			<div class="mt-6 flex justify-end space-x-3">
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

		</div>
	{/if}
</div>