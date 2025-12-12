import fs from 'fs';
import path from 'path';

export async function POST({ request }) {
	try {
		const santriData = await request.json();
		
		// Path to the santri.json file
		const santriPath = path.join(process.cwd(), 'src', 'lib', 'data', 'santri.json');
		
		// Write the updated santri data to the file
		fs.writeFileSync(santriPath, JSON.stringify(santriData, null, 2), 'utf8');
		
		return new Response(
			JSON.stringify({ success: true, message: 'Santri data saved successfully' }),
			{ status: 200, headers: { 'Content-Type': 'application/json' } }
		);
	} catch (error) {
		console.error('Error saving santri data:', error);
		return new Response(
			JSON.stringify({ success: false, message: 'Failed to save santri data: ' + error.message }),
			{ status: 500, headers: { 'Content-Type': 'application/json' } }
		);
	}
}