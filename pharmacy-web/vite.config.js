import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// During `npm run dev`, /api requests are proxied to the .NET API.
// `npm run build` emits the production bundle straight into the API's
// wwwroot, so a single `dotnet run` can serve the whole app.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:5050',
    },
  },
  build: {
    outDir: '../PharmacyApp.Api/wwwroot',
    emptyOutDir: true,
  },
});
