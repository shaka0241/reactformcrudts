import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Vite utiliza estos plugins para procesar React y las clases de Tailwind.
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
