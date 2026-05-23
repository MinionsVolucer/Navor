/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    const pages = [
      'area-empresarial',
      'armazenagem',
      'cases',
      'centro-logistico',
      'contato',
      'distribuicao',
      'empresa',
      'fulfillment',
      'rastreamento',
      'servicos',
      'tecnologia',
      'transporte',
    ];

    return [
      {
        source: '/index.html',
        destination: '/',
        permanent: false,
      },
      ...pages.map((page) => ({
        source: `/${page}.html`,
        destination: `/${page}`,
        permanent: false,
      })),
    ];
  },
};

export default nextConfig;
