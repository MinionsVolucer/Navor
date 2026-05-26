export const siteConfig = {
  name: 'Navor',
  legalName: 'Navor Logística Inteligente',
  url: 'https://navor.com.br',
  description:
    'Centros logísticos, fulfillment e distribuição operados por dados. Para empresas que tratam logística como vantagem competitiva.',
  locale: 'pt-BR',
  ogLocale: 'pt_BR',
  defaultOgImage: '/Imagens/navor-og-default.png',
  contact: {
    email: 'contato@navor.com.br',
    phone: '+55 11 3000-0000',
    address: 'Cajamar/SP — HQ',
    dpoEmail: 'dpo@navor.com.br',
  },
  social: {
    linkedin: 'https://www.linkedin.com/company/navor',
    instagram: 'https://www.instagram.com/navor',
    youtube: 'https://www.youtube.com/@navor',
  },
};

export const institutionalRoutes = [
  { path: '/sobre-nos', title: 'Sobre Nós' },
  { path: '/politica-de-privacidade', title: 'Política de Privacidade' },
  { path: '/politica-de-cookies', title: 'Política de Cookies' },
  { path: '/termos-de-uso', title: 'Termos de Uso' },
  { path: '/termos-de-servico', title: 'Termos de Serviço' },
];

export const marketingRoutes = [
  { path: '/', title: 'Início', priority: 1.0 },
  { path: '/empresa', title: 'Empresa', priority: 0.8 },
  { path: '/servicos', title: 'Serviços', priority: 0.8 },
  { path: '/centro-logistico', title: 'Centro Logístico', priority: 0.7 },
  { path: '/armazenagem', title: 'Armazenagem', priority: 0.7 },
  { path: '/distribuicao', title: 'Distribuição', priority: 0.7 },
  { path: '/transporte', title: 'Transporte', priority: 0.7 },
  { path: '/fulfillment', title: 'Fulfillment', priority: 0.7 },
  { path: '/tecnologia', title: 'Tecnologia', priority: 0.7 },
  { path: '/rastreamento', title: 'Rastreamento', priority: 0.6 },
  { path: '/cases', title: 'Cases', priority: 0.6 },
  { path: '/contato', title: 'Contato', priority: 0.6 },
  { path: '/area-empresarial', title: 'Área Empresarial', priority: 0.4 },
];
