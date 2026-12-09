/** @type {import('next').NextConfig} */
// Static export for GitHub Pages. Served from the root of buildwithamar.com (custom domain, see public/CNAME).
const basePath = ""; // served from the root of buildwithamar.com

module.exports = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};
