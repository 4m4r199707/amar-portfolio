/** @type {import('next').NextConfig} */
// Static export for GitHub Pages. The site lives under /amar-portfolio in production.
const isProd = process.env.NODE_ENV === "production";
const basePath = isProd ? "/amar-portfolio" : "";

module.exports = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};
