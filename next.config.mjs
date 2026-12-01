/** @type {import('next').NextConfig} */
const nextConfig = {
  // the site is fully static: `npm run build` also writes a ready-to-host copy into /out
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
