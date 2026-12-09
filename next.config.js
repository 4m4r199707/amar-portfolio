/** @type {import('next').NextConfig} */
// Static export, served by Nginx from the root of buildwithamar.com (see .github/workflows/deploy.yml).
const basePath = "";

module.exports = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};
