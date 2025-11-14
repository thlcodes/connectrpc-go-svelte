import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import path from "path"

export default defineConfig({
	plugins: [sveltekit()],
	server: {
		fs: {
			"allow": ["src", "gen/js", "node_modules", ".svelte-kit"]
		}
	}
});
