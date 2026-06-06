/** @type {import('next').NextConfig} */
const nextConfig = {
  // output: 'export',
  images: {
    unoptimized: true, // Se for true, não precisa estruturar remotePatterns.
  },
  // experimental: {
  //   reactCompiler: true,
  // },
};

module.exports = nextConfig;
