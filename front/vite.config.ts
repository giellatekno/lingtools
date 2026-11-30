import adapter from "@sveltejs/adapter-node";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import { paraglideVitePlugin } from "@inlang/paraglide-js";
import tailwindcss from "@tailwindcss/vite";
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";
import { enhancedImages } from "@sveltejs/enhanced-img";

// If the app should live under a subpath on the domain, such as
// e.g. some.domain.com/subdir - then set this to "/subdir"
const base = (process.env.BASE_PATH ?? "") as "" | `/${string}`;

export default defineConfig({
    server: {
        // needed for the local nginx to see the dev server
        host: "0.0.0.0",
    },

    plugins: [
        tailwindcss(),
        enhancedImages(),
        sveltekit({
            preprocess: [vitePreprocess()],
            paths: { base },
            adapter: adapter(),
        }),

        paraglideVitePlugin({
            project: "./project.inlang",
            outdir: "./src/lib/paraglide",
            strategy: ["localStorage", "cookie", "preferredLanguage", "baseLocale"],
        }),
    ],
});
