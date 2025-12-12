import adapter from '@sveltejs/adapter-netlify';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		adapter: adapter({
			// Netlify adapter options
			edge: false,
			split: false
		}),
		paths: {
			// Ensure base path is correctly set for Netlify
			base: ''
		}
	}
};

export default config;