import fs from 'fs';
import path from 'path';

export async function POST({ request }) {
	try {
		// Check if this is a multipart form request (file upload)
		const contentType = request.headers.get('content-type') || '';
		
		if (contentType.includes('multipart/form-data')) {
			// Handle file upload
			// In a real implementation, you would process the file here
			// For now, we'll just return a placeholder response
			return new Response(
				JSON.stringify({ success: true, message: 'File upload not implemented in this demo' }),
				{ status: 200, headers: { 'Content-Type': 'application/json' } }
			);
		} else {
			// Handle JSON data (article data)
			const articles = await request.json();
			
			// Path to the articles.json file
			const articlesPath = path.join(process.cwd(), 'src', 'lib', 'articles.json');
			
			// Write the updated articles to the file
			fs.writeFileSync(articlesPath, JSON.stringify(articles, null, 2), 'utf8');
			
			return new Response(
				JSON.stringify({ success: true, message: 'Articles saved successfully' }),
				{ status: 200, headers: { 'Content-Type': 'application/json' } }
			);
		}
	} catch (error) {
		console.error('Error saving articles:', error);
		return new Response(
			JSON.stringify({ success: false, message: 'Failed to save articles: ' + error.message }),
			{ status: 500, headers: { 'Content-Type': 'application/json' } }
		);
	}
}