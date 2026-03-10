import vue from "@vitejs/plugin-vue";
import vike from "vike/plugin";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [vike(), vue(), tailwindcss()],
});
