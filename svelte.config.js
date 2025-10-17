import adapter from '@sveltejs/adapter-auto'; // you can switch to '@sveltejs/adapter-vercel' later
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

const config = {
	preprocess: vitePreprocess(),
	kit: {
		adapter: adapter()
	}
};

export default config;
