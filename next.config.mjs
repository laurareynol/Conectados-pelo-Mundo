/**
 * Dois destinos de deploy:
 * - Vercel (padrão): app Next.js normal, com otimização de imagens. `npm run build`.
 * - GitHub Pages: com PAGES_BASE_PATH definido, gera um site estático na pasta `out/`:
 *     PAGES_BASE_PATH=/Conectados-pelo-Mundo npm run build:pages
 */
const basePath = process.env.PAGES_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: {
    // Fotos de placeholder carregadas direto do CDN do Unsplash.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
    ...(basePath ? { unoptimized: true } : {}),
  },
  ...(basePath ? { output: "export", basePath, trailingSlash: true } : {}),
};

export default nextConfig;
