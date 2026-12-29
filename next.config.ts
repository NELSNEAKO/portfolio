/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    unoptimized: true
  },
  // Old resume links (Word files) now point to the current PDF.
  async redirects() {
    return [
      { source: "/neil-gualiza-resume.docx", destination: "/neil-gualiza-resume.pdf", permanent: true },
      { source: "/Neil%20Gualiza.docx", destination: "/neil-gualiza-resume.pdf", permanent: true },
    ];
  },
};

export default nextConfig;
