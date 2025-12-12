import fs from 'fs';
import path from 'path';

export async function POST({ request }) {
	try {
		// Get the prestasi data from the request
		const prestasiData = await request.json();
		
		// Path to the prestasi.json file
		const prestasiPath = path.join(process.cwd(), 'src', 'lib', 'data', 'prestasi.json');
		
		// Write the updated prestasi data to the file
		fs.writeFileSync(prestasiPath, JSON.stringify(prestasiData, null, 2), 'utf8');
		
		return new Response(
			JSON.stringify({ success: true, message: 'Prestasi data saved successfully' }),
			{ status: 200, headers: { 'Content-Type': 'application/json' } }
		);
	} catch (error) {
		console.error('Error saving prestasi data:', error);
		return new Response(
			JSON.stringify({ success: false, message: 'Failed to save prestasi data: ' + error.message }),
			{ status: 500, headers: { 'Content-Type': 'application/json' } }
		);
	}
}