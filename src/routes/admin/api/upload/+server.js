import fs from 'fs';
import path from 'path';

export async function POST({ request }) {
	try {
		// Get the uploaded file
		const data = await request.formData();
		const file = data.get('file');
		
		if (!file) {
			return new Response(
				JSON.stringify({ success: false, message: 'No file provided' }),
				{ status: 400, headers: { 'Content-Type': 'application/json' } }
			);
		}
		
		// Generate a unique filename
		const timestamp = Date.now();
		const filename = `${timestamp}-${file.name}`;
		const filepath = path.join(process.cwd(), 'static', 'images', filename);
		
		// Save the file
		const fileArrayBuffer = await file.arrayBuffer();
		const buffer = Buffer.from(fileArrayBuffer);
		fs.writeFileSync(filepath, buffer);
		
		// Return the path to the saved file
		const fileUrl = `/images/${filename}`;
		
		return new Response(
			JSON.stringify({ success: true, message: 'File uploaded successfully', path: fileUrl }),
			{ status: 200, headers: { 'Content-Type': 'application/json' } }
		);
	} catch (error) {
		console.error('Error uploading file:', error);
		return new Response(
			JSON.stringify({ success: false, message: 'Failed to upload file: ' + error.message }),
			{ status: 500, headers: { 'Content-Type': 'application/json' } }
		);
	}
}