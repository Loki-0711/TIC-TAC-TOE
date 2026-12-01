import { defineConfig } from "vite";

export default defineConfig({
    esbuild: {
        loader: "jsx",
        include: /.*\.jsx?$/,
        exclude: /node_modules/
    },
    optimizeDeps: {
        esbuildOptions: {
            loader: {
                ".js": "jsx"
            }
        }
    }
});