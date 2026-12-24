import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" keeps every path relative, so the built site works on Netlify, Vercel,
// GitHub Pages, or any folder you upload it to.
export default defineConfig({ base: "./", plugins: [react()] });
