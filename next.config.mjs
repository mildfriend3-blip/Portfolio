/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export so GitHub Pages can serve it (no Node server needed).
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  // For a project page (github.io/<repo>/) build with NEXT_PUBLIC_BASE_PATH=/<repo>.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
};

export default nextConfig;
