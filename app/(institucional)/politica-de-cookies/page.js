import Link from 'next/link';
import { siteConfig } from '@/shared/config/site';
import { JsonLd } from '@/shared/seo/JsonLd';
import { buildBreadcrumb, buildWebPage } from '@/shared/seo/schema';

const pageUrl = `${siteConfig.url}/politica-de-cookies`;
const pageTitle = 'Política de Cookies';
const pageDescription =
  'Política de Cookies da Navor: o que são cookies, tipos utilizados, finalidades, tempo de retenção, terceiros, instruções por navegador e como gerenciar suas preferências em conformidade com a LGPD.';
const lastUpdated = '26 de maio de 2026';

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: `${pageTitle} | ${siteConfig.name}`,
    description: pageDescription,
    url: pageUrl,
    siteName: siteConfig.name,
    locale: siteConfig.ogLocale,
    type: 'website',
    images: [{ url: `${siteConfig.url}${siteConfig.defaultOgImage}`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${pageTitle} | ${siteConfig.name}`,
    description: pageDescription,
    images: [`${siteConfig.url}${siteConfig.defaultOgImage}`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
};

const tocStyle = {
  background: 'rgba(255,255,255,.02)',
  border: '1px solid rgba(255,255,255,.08)',
  borderRadius: 8,
  padding: '20px 24px',
  marginBottom: 48,
  fontSize: 15,
};

const tocListStyle = { paddingLeft: 22, margin: 0, lineHeight: 2, color: 'var(--cinza-med)' };
const tocLinkStyle = { color: 'inherit', textDecoration: 'none' };
const h2Style = { fontSize: 'clamp(24px,3vw,30px)', marginTop: 56, marginBottom: 18, color: 'var(--branco)' };
const h3Style = { fontSize: 19, marginTop: 32, marginBottom: 12, color: 'var(--branco)' };
const noteStyle = {
  background: 'rgba(255,107,26,.08)',
  border: '1px solid rgba(255,107,26,.35)',
  borderRadius: 8,
  padding: '16px 20px',
  marginBottom: 40,
  fontSize: 15,
};

export default function PoliticaCookiesPage() {
  const breadcrumb = buildBreadcrumb([
    { name: 'Início', url: '/' },
    { name: pageTitle, url: '/politica-de-cookies' },
  ]);

  const webpage = buildWebPage({
    name: pageTitle,
    description: pageDescription,
    url: pageUrl,
    dateModified: '2026-05-26',
  });

  return (
    <>
      <JsonLd data={breadcrumb} />
      <JsonLd data={webpage} />

      <section className="page-hero">
        <div className="grid-bg"></div>
        <div className="container">
          <div className="page-hero-inner">
            <div className="breadcrumbs">
              <Link href="/">início</Link>
              <span>/</span>
              <span>política de cookies</span>
            </div>
            <div className="eyebrow">Institucional · LGPD</div>
            <h1>Política de Cookies</h1>
            <p className="lead">
              Esta política descreve, em detalhe, o que são cookies e tecnologias similares, como
              a {siteConfig.legalName} as utiliza, para quais finalidades, com quais terceiros, por
              quanto tempo, e como você, titular dos dados, pode gerenciar suas preferências.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="container" style={{ maxWidth: 880 }}>
          <article style={{ fontSize: 17, lineHeight: 1.75, color: 'var(--cinza-claro)' }}>
            <aside role="note" style={noteStyle}>
              <strong style={{ color: 'var(--branco)' }}>Aviso:</strong> Este documento é um
              modelo institucional base. Antes de publicar em produção, valide com sua equipe técnica
              a lista efetiva de cookies em uso (incluindo de terceiros) e ajuste com apoio jurídico
              para refletir as finalidades reais de tratamento.
            </aside>

            <nav aria-label="Sumário desta página" style={tocStyle}>
              <strong style={{ color: 'var(--branco)', display: 'block', marginBottom: 12 }}>Sumário</strong>
              <ol style={tocListStyle}>
                <li><a href="#introducao" style={tocLinkStyle}>1. Introdução</a></li>
                <li><a href="#o-que-sao" style={tocLinkStyle}>2. O que são cookies e tecnologias similares</a></li>
                <li><a href="#tipos-finalidade" style={tocLinkStyle}>3. Tipos de cookies por finalidade</a></li>
                <li><a href="#cookies-terceiros" style={tocLinkStyle}>4. Cookies de terceiros</a></li>
                <li><a href="#duracao" style={tocLinkStyle}>5. Tempo de retenção</a></li>
                <li><a href="#base-legal" style={tocLinkStyle}>6. Base legal e consentimento</a></li>
                <li><a href="#gestao-navegador" style={tocLinkStyle}>7. Como gerenciar nos principais navegadores</a></li>
                <li><a href="#gestao-mobile" style={tocLinkStyle}>8. Configurações em dispositivos móveis</a></li>
                <li><a href="#opt-out" style={tocLinkStyle}>9. Ferramentas de opt-out e Do Not Track</a></li>
                <li><a href="#consequencias" style={tocLinkStyle}>10. Consequências de recusar cookies</a></li>
                <li><a href="#alteracoes" style={tocLinkStyle}>11. Atualizações desta política</a></li>
                <li><a href="#contato" style={tocLinkStyle}>12. Contato</a></li>
              </ol>
            </nav>

            <h2 id="introducao" style={h2Style}>1. Introdução</h2>
            <p>
              A presente Política de Cookies integra o conjunto de documentos institucionais da
              {' '}{siteConfig.legalName} e deve ser lida em conjunto com a{' '}
              <Link href="/politica-de-privacidade">Política de Privacidade</Link> e com os{' '}
              <Link href="/termos-de-uso">Termos de Uso</Link>. A finalidade deste documento é
              fornecer transparência integral sobre as tecnologias de armazenamento local e
              rastreamento utilizadas em nossos canais digitais.
            </p>

            <h2 id="o-que-sao" style={h2Style}>2. O que são cookies e tecnologias similares</h2>
            <p>
              Cookies são pequenos arquivos de texto, normalmente compostos por letras e números,
              armazenados pelo navegador no dispositivo do usuário quando este acessa um site. Eles
              permitem que o site reconheça o dispositivo em visitas futuras, lembre preferências,
              mantenha sessões ativas e meça o desempenho de páginas.
            </p>
            <p>
              Para fins desta política, o termo &quot;cookies&quot; abrange também tecnologias
              funcionalmente similares, incluindo:
            </p>
            <ul style={{ paddingLeft: 22 }}>
              <li><strong style={{ color: 'var(--branco)' }}>Local Storage e Session Storage:</strong> mecanismos de armazenamento de dados no navegador, mais amplos do que cookies, utilizados para guardar preferências e estado da aplicação.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Pixels e tags de rastreamento:</strong> imagens transparentes ou trechos de código carregados em páginas e e-mails, usados para registrar leitura e abertura.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Fingerprinting de dispositivo:</strong> identificação probabilística baseada em características técnicas do navegador e do hardware. A Navor não emprega fingerprinting agressivo para perfilamento publicitário.</li>
              <li><strong style={{ color: 'var(--branco)' }}>SDKs e bibliotecas de terceiros:</strong> componentes de software integrados ao site que podem definir cookies em seu navegador.</li>
            </ul>

            <h2 id="tipos-finalidade" style={h2Style}>3. Tipos de cookies por finalidade</h2>
            <p>
              Classificamos os cookies utilizados em quatro categorias funcionais:
            </p>
            <h3 style={h3Style}>3.1. Cookies estritamente necessários</h3>
            <p>
              Indispensáveis ao funcionamento técnico do site. Incluem cookies de sessão,
              autenticação, balanceamento de carga, prevenção de fraudes e segurança. Não exigem
              consentimento prévio do titular, pois sua base legal é o legítimo interesse na
              operação segura e funcional do serviço (LGPD, art. 7º, IX).
            </p>
            <h3 style={h3Style}>3.2. Cookies de preferências</h3>
            <p>
              Armazenam escolhas do usuário como idioma, exibição de elementos, formato preferido
              de conteúdo e estado de componentes da interface (por exemplo, painéis recolhidos).
              Quando vinculados a contas autenticadas, podem ter base contratual; quando aplicados
              a visitantes anônimos, base de consentimento.
            </p>
            <h3 style={h3Style}>3.3. Cookies analíticos e estatísticos</h3>
            <p>
              Coletam dados agregados sobre o uso do site — páginas visitadas, tempo de permanência,
              origem de tráfego, performance de carregamento. São utilizados para melhorar a
              usabilidade e a estabilidade do produto. Quando configurados com agregação e
              anonimização desde a coleta, podem ser tratados com base no legítimo interesse;
              quando permitem identificação individual, exigem consentimento prévio.
            </p>
            <h3 style={h3Style}>3.4. Cookies de marketing e personalização</h3>
            <p>
              Usados para mensurar campanhas, atribuir conversões, personalizar comunicações e
              limitar a frequência de exibição de mensagens. Sempre dependem de consentimento
              prévio, livre, informado e revogável.
            </p>

            <h2 id="cookies-terceiros" style={h2Style}>4. Cookies de terceiros</h2>
            <p>
              Determinadas funcionalidades de nossos canais digitais dependem de serviços
              prestados por terceiros — provedores de analytics, hospedagem, distribuição de
              conteúdo (CDN), prevenção de fraude e marketing. Esses terceiros podem definir
              cookies próprios em seu navegador, regidos por suas próprias políticas de
              privacidade, das quais recomendamos a leitura. A presença dessas integrações é
              informada nas configurações de consentimento, quando ativadas no banner.
            </p>

            <h2 id="duracao" style={h2Style}>5. Tempo de retenção</h2>
            <p>
              Cookies são classificados, quanto à duração, em duas categorias:
            </p>
            <ul style={{ paddingLeft: 22 }}>
              <li><strong style={{ color: 'var(--branco)' }}>Cookies de sessão:</strong> apagados automaticamente ao encerrar o navegador.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Cookies persistentes:</strong> permanecem armazenados entre sessões, por período pré-definido por cada cookie — tipicamente de alguns minutos a 24 meses. A Navor adota a regra geral de retenção máxima de 12 meses para cookies próprios analíticos e 24 meses para cookies de preferências, prazos passíveis de ajuste conforme finalidade específica.</li>
            </ul>

            <h2 id="base-legal" style={h2Style}>6. Base legal e consentimento</h2>
            <p>
              Para os cookies necessários, aplicamos como base legal o legítimo interesse na
              operação adequada do site (LGPD, art. 7º, IX). Para cookies não essenciais — em
              particular analytics granulares e marketing — utilizamos a base do consentimento do
              titular (LGPD, art. 7º, I), coletado de forma livre, informada, inequívoca e
              específica, e revogável a qualquer momento, com a mesma facilidade com que foi
              concedido. Após a revogação, o tratamento subsequente cessa, sem prejuízo do
              tratamento legítimo realizado antes da revogação.
            </p>

            <h2 id="gestao-navegador" style={h2Style}>7. Como gerenciar nos principais navegadores</h2>
            <p>
              Você pode aceitar, recusar ou apagar cookies a qualquer momento, ajustando as
              configurações do seu navegador. Os principais navegadores oferecem documentação
              dedicada para gerenciamento de cookies, normalmente acessível pelo menu de
              configurações de privacidade.
            </p>
            <ul style={{ paddingLeft: 22 }}>
              <li><strong style={{ color: 'var(--branco)' }}>Google Chrome:</strong> menu &quot;Configurações&quot; → &quot;Privacidade e segurança&quot; → &quot;Cookies de terceiros&quot;.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Mozilla Firefox:</strong> menu &quot;Configurações&quot; → &quot;Privacidade e Segurança&quot; → seção &quot;Cookies e dados de sites&quot;.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Safari:</strong> menu &quot;Safari&quot; → &quot;Preferências&quot; → aba &quot;Privacidade&quot;.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Microsoft Edge:</strong> menu &quot;Configurações&quot; → &quot;Cookies e permissões de site&quot;.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Brave, Opera e demais navegadores:</strong> consulte o menu de configurações de privacidade do respectivo navegador.</li>
            </ul>

            <h2 id="gestao-mobile" style={h2Style}>8. Configurações em dispositivos móveis</h2>
            <p>
              Em smartphones e tablets, configurações de privacidade adicionais estão disponíveis no
              sistema operacional, complementando os controles do navegador:
            </p>
            <ul style={{ paddingLeft: 22 }}>
              <li><strong style={{ color: 'var(--branco)' }}>iOS (iPhone/iPad):</strong> &quot;Ajustes&quot; → &quot;Privacidade e Segurança&quot; → &quot;Rastreamento&quot;, e &quot;Ajustes&quot; → &quot;Safari&quot; para controles específicos do navegador.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Android:</strong> &quot;Configurações&quot; → &quot;Privacidade&quot;, com opção adicional &quot;ID de publicidade&quot;.</li>
            </ul>

            <h2 id="opt-out" style={h2Style}>9. Ferramentas de opt-out e Do Not Track</h2>
            <p>
              Além das configurações do navegador, é possível recusar publicidade comportamental
              através de plataformas dedicadas, como Your Online Choices (youronlinechoices.eu) e
              Network Advertising Initiative (networkadvertising.org). A Navor procura respeitar o
              sinal Do Not Track (DNT) quando enviado pelo navegador, ainda que esse sinal não tenha
              padronização universal entre provedores de tecnologia.
            </p>

            <h2 id="consequencias" style={h2Style}>10. Consequências de recusar cookies</h2>
            <p>
              A recusa de cookies estritamente necessários pode comprometer funcionalidades
              críticas do site — incluindo autenticação, carrinhos persistentes e segurança. A
              recusa de cookies não essenciais não afeta a navegação básica, mas pode reduzir a
              personalização de conteúdo e limitar nossa capacidade de medir e melhorar a
              experiência geral.
            </p>

            <h2 id="alteracoes" style={h2Style}>11. Atualizações desta política</h2>
            <p>
              Esta política pode ser revisada periodicamente para refletir mudanças tecnológicas,
              regulatórias ou operacionais. Alterações relevantes serão sinalizadas no banner de
              consentimento e nesta página, com nova data de atualização. Recomendamos revisão
              periódica.
            </p>

            <h2 id="contato" style={h2Style}>12. Contato</h2>
            <p>
              Dúvidas sobre esta política, sobre cookies específicos ou sobre o exercício de seus
              direitos podem ser enviadas ao Encarregado de Dados (DPO) pelo e-mail{' '}
              <a href={`mailto:${siteConfig.contact.dpoEmail}`}>{siteConfig.contact.dpoEmail}</a>{' '}
              ou pelos demais canais listados em{' '}
              <Link href="/contato">Contato</Link>.
            </p>

            <p style={{ marginTop: 56, fontSize: 14, color: 'var(--cinza-med)' }}>
              Última atualização: {lastUpdated}.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
