 
/** @type {import('next').NextConfig} */
export const nextConfig = {
  output: 'export',
  eslint: {
    // Remova ou adicione pastas de acordo com a estrutura do seu projeto
    dirs: ['.'],
  },
  images: {
    unoptimized: true,
    images: {
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'raw.githubusercontent.com',
          port: '',
          pathname: '/**',
        },
      ],
    },
  },
  experimental: {
    reactCompiler: true,
  },
};
