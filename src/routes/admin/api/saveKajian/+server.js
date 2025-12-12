import fs from 'fs';
import path from 'path';

export async function POST({ request }) {
	try {
		const kajianData = await request.json();
		
		// Path to the kajian.json file
		const kajianPath = path.join(process.cwd(), 'src', 'lib', 'data', 'kajian.json');
		
		// Write the updated kajian data to the file
		fs.writeFileSync(kajianPath, JSON.stringify(kajianData, null, 2), 'utf8');
		
		return new Response(
			JSON.stringify({ success: true, message: 'Kajian data saved successfully' }),
			{ status: 200, headers: { 'Content-Type': 'application/json' } }
		);
	} catch (error) {
		console.error('Error saving kajian data:', error);
		return new Response(
			JSON.stringify({ success: false, message: 'Failed to save kajian data: ' + error.message }),
			{ status: 500, headers: { 'Content-Type': 'application/json' } }
		);
	}
}