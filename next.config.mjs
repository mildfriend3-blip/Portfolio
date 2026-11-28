/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export so GitHub Pages can serve it (no Node server needed).
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
