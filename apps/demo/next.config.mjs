/** @type {import('next').NextConfig} */
const isGhPages = process.env.GITHUB_PAGES === 'true';

const nextConfig = {
  transpilePackages: ["@spgi/spgi-ui", "@spgi/config", "@spgi/tokens"],
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  ...(isGhPages
    ? {
        basePath: '/spgi-ui',
        assetPrefix: '/spgi-ui/',
      }
    : {})
};

export default nextConfig;