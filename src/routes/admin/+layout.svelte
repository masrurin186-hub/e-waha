<script>
	import { page } from '$app/stores';
	import { navigating } from '$app/stores';
</script>

<div class="min-h-screen bg-gray-50">
	<header class="bg-white shadow">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="flex justify-between h-16">
				<div class="flex">
					<div class="flex-shrink-0 flex items-center">
						<h1 class="text-xl font-bold text-gray-900">Admin Dashboard</h1>
					</div>
					<nav class="ml-6 flex space-x-4">
						<a 
							href="/admin" 
							class="inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium 
								{($page.url.pathname === '/admin' || $page.url.pathname === '/admin/') ? 'border-blue-500 text-gray-900' : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'}"
						>
							Artikel
						</a>
						<a 
							href="/admin/prestasi" 
							class="inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium 
								{($page.url.pathname === '/admin/prestasi' || $page.url.pathname.startsWith('/admin/prestasi/')) ? 'border-blue-500 text-gray-900' : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'}"
						>
							Prestasi
						</a>
						<a 
							href="/admin/kajian" 
							class="inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium 
								{($page.url.pathname === '/admin/kajian' || $page.url.pathname.startsWith('/admin/kajian/')) ? 'border-blue-500 text-gray-900' : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'}"
						>
							Kajian
						</a>
						<a 
							href="/admin/ppdb" 
							class="inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium 
								{($page.url.pathname === '/admin/ppdb' || $page.url.pathname.startsWith('/admin/ppdb/')) ? 'border-blue-500 text-gray-900' : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'}"
						>
							PPDB
						</a>
						<a 
							href="/admin/santri" 
							class="inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium 
								{($page.url.pathname === '/admin/santri' || $page.url.pathname.startsWith('/admin/santri/')) ? 'border-blue-500 text-gray-900' : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'}"
						>
							Data Santri
						</a>
					</nav>
				</div>
				<div class="flex items-center">
					<a href="/" class="text-gray-500 hover:text-gray-700">
						Kembali ke Website
					</a>
				</div>
			</div>
		</div>
	</header>
	
	<main>
		<slot></slot>
	</main>
</div>