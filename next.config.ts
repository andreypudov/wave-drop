import type { NextConfig } from "next";

// GitHub Pages serves a project site under /<repo>, so the deploy workflow
// passes that prefix in. Locally it is empty and the app is served from /.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
