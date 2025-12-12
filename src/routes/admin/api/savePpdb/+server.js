import fs from 'fs';
import path from 'path';

export async function POST({ request }) {
	try {
		const ppdbData = await request.json();
		
		// Path to the ppdb.json file
		const ppdbPath = path.join(process.cwd(), 'src', 'lib', 'data', 'ppdb.json');
		
		// Write the updated ppdb data to the file
		fs.writeFileSync(ppdbPath, JSON.stringify(ppdbData, null, 2), 'utf8');
		
		return new Response(
			JSON.stringify({ success: true, message: 'PPDB data saved successfully' }),
			{ status: 200, headers: { 'Content-Type': 'application/json' } }
		);
	} catch (error) {
		console.error('Error saving PPDB data:', error);
		return new Response(
			JSON.stringify({ success: false, message: 'Failed to save PPDB data: ' + error.message }),
			{ status: 500, headers: { 'Content-Type': 'application/json' } }
		);
	}
}