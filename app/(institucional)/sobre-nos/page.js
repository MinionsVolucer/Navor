import Link from 'next/link';
import { siteConfig } from '@/shared/config/site';
import { JsonLd } from '@/shared/seo/JsonLd';
import { organizationSchema, buildBreadcrumb, buildWebPage } from '@/shared/seo/schema';

const pageUrl = `${siteConfig.url}/sobre-nos`;
const pageTitle = 'Sobre Nós';
const pageDescription =
  'Quem é a Navor: missão, visão, valores, história completa, liderança, estrutura operacional, certificações, ESG e identificação legal. Operador logístico tecnológico para empresas que tratam logística como vantagem competitiva.';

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

const lastUpdated = '26 de maio de 2026';

const tocStyle = {
  background: 'rgba(255,255,255,.02)',
  border: '1px solid rgba(255,255,255,.08)',
  borderRadius: 8,
  padding: '20px 24px',
  marginBottom: 48,
  fontSize: 15,
};

const tocListStyle = {
  paddingLeft: 22,
  margin: 0,
  lineHeight: 2,
  color: 'var(--cinza-med)',
};

const tocLinkStyle = { color: 'inherit', textDecoration: 'none' };

const h2Style = { fontSize: 'clamp(24px,3vw,30px)', marginTop: 56, marginBottom: 18, color: 'var(--branco)' };

const h3Style = { fontSize: 19, marginTop: 32, marginBottom: 12, color: 'var(--branco)' };

export default function SobreNosPage() {
  const breadcrumb = buildBreadcrumb([
    { name: 'Início', url: '/' },
    { name: pageTitle, url: '/sobre-nos' },
  ]);

  const webpage = buildWebPage({
    name: pageTitle,
    description: pageDescription,
    url: pageUrl,
    dateModified: '2026-05-26',
  });

  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd data={breadcrumb} />
      <JsonLd data={webpage} />

      <section className="page-hero">
        <div className="grid-bg"></div>
        <div className="container">
          <div className="page-hero-inner">
            <div className="breadcrumbs">
              <Link href="/">início</Link>
              <span>/</span>
              <span>sobre nós</span>
            </div>
            <div className="eyebrow">Institucional</div>
            <h1>Sobre a Navor</h1>
            <p className="lead">
              Operador logístico tecnológico premium do Brasil. Operamos centros logísticos, frotas
              dedicadas e plataforma proprietária com a obsessão de transformar movimentação física
              em dado previsível, para empresas que tratam logística como vantagem competitiva.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="container" style={{ maxWidth: 880 }}>
          <article style={{ fontSize: 17, lineHeight: 1.75, color: 'var(--cinza-claro)' }}>
            <nav aria-label="Sumário desta página" style={tocStyle}>
              <strong style={{ color: 'var(--branco)', display: 'block', marginBottom: 12 }}>Sumário</strong>
              <ol style={tocListStyle}>
                <li><a href="#identidade" style={tocLinkStyle}>1. Identidade institucional</a></li>
                <li><a href="#missao" style={tocLinkStyle}>2. Missão</a></li>
                <li><a href="#visao" style={tocLinkStyle}>3. Visão</a></li>
                <li><a href="#valores" style={tocLinkStyle}>4. Valores e princípios</a></li>
                <li><a href="#historia" style={tocLinkStyle}>5. Nossa história</a></li>
                <li><a href="#estrutura" style={tocLinkStyle}>6. Estrutura operacional</a></li>
                <li><a href="#lideranca" style={tocLinkStyle}>7. Liderança</a></li>
                <li><a href="#cultura" style={tocLinkStyle}>8. Cultura e pessoas</a></li>
                <li><a href="#certificacoes" style={tocLinkStyle}>9. Certificações e compliance</a></li>
                <li><a href="#esg" style={tocLinkStyle}>10. ESG e responsabilidade</a></li>
                <li><a href="#dados-legais" style={tocLinkStyle}>11. Identificação legal</a></li>
                <li><a href="#contato" style={tocLinkStyle}>12. Canais de contato</a></li>
              </ol>
            </nav>

            <h2 id="identidade" style={h2Style}>1. Identidade institucional</h2>
            <p>
              A {siteConfig.legalName} é uma empresa brasileira de logística integrada, fundada em
              2019 na cidade de Cajamar, estado de São Paulo. Combina infraestrutura física —
              centros logísticos, frota multimodal e equipes operacionais — com tecnologia proprietária
              de dados, automação e visibilidade, atendendo empresas que dependem de operações
              logísticas críticas para seus modelos de negócio.
            </p>
            <p>
              Operamos hoje uma malha nacional com doze hubs ativos, mais de trezentos e quarenta mil
              metros quadrados de área de armazenagem, oitocentos e vinte veículos próprios ou dedicados
              e um time superior a dois mil e quatrocentos colaboradores diretos, somados a parceiros
              estratégicos de transporte regional e last mile. Nosso posicionamento de mercado é o de
              operador logístico tecnológico premium: combinamos rigor operacional, governança de
              dados e contratos de nível de serviço (SLA) auditáveis.
            </p>

            <h2 id="missao" style={h2Style}>2. Missão</h2>
            <p>
              Mover o que importa, com previsibilidade. Cada pedido que processamos sustenta a
              reputação de quem confia em nós. Projetamos cada hub, cada rota e cada linha de código
              com a obsessão de quem sabe que logística falhada custa o cliente do nosso cliente.
              Não nos enxergamos como transporte ou depósito, mas como infraestrutura crítica e
              inteligência operacional em movimento.
            </p>

            <h2 id="visao" style={h2Style}>3. Visão</h2>
            <p>
              Ser, até 2030, a plataforma logística de referência da América Latina em operações
              orientadas por dados, com cobertura ampliada para o Mercosul, indicadores operacionais
              auditados publicamente e meta de neutralização de cinquenta por cento das emissões de
              carbono associadas à nossa frota.
            </p>

            <h2 id="valores" style={h2Style}>4. Valores e princípios</h2>
            <p>Cinco princípios regem cada decisão da empresa, desde a alocação de capital até a operação diária:</p>
            <ol style={{ paddingLeft: 22 }}>
              <li><strong style={{ color: 'var(--branco)' }}>Precisão obsessiva.</strong> Cada SKU, cada quilômetro e cada minuto é rastreado e auditado. Excelência operacional nasce do detalhe, não do esforço.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Inteligência operacional.</strong> Decisões são guiadas por dados verificáveis. Toda hipótese vira métrica antes de virar prática estabelecida.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Confiança estrutural.</strong> Escala, robustez e governança. Empresas críticas se apoiam na nossa infraestrutura para entregar a sua promessa de marca.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Transparência radical.</strong> O cliente vê o que nós vemos, em tempo real. Erros são assumidos publicamente, com plano e prazo de correção.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Pessoas movem operação.</strong> Tecnologia é poderosa, mas é o time que opera. Investimos sistematicamente em formação técnica, segurança no trabalho e cultura de mérito.</li>
            </ol>

            <h2 id="historia" style={h2Style}>5. Nossa história</h2>
            <p>
              A Navor foi fundada em 2019 por três sócios oriundos da Loggi, da McKinsey & Company e
              da indústria de bens de consumo. A operação começou em um galpão de doze mil metros
              quadrados em Cajamar, atendendo inicialmente cinco clientes de mid-market do varejo
              eletrônico, com foco em distribuição regional e last mile.
            </p>
            <h3 style={h3Style}>2021 — Série A e expansão para o Sudeste</h3>
            <p>
              Em 2021, a empresa captou rodada Série A no valor de oitenta milhões de reais, liderada
              por fundo de venture capital nacional. O aporte financiou a abertura de hubs no Rio de
              Janeiro, em Belo Horizonte e em Campinas, além da automação parcial do hub flagship em
              Cajamar com mezaninos, sorters e operação em três turnos.
            </p>
            <h3 style={h3Style}>2023 — Vertical farma e ampliação de capital</h3>
            <p>
              A rodada Série B, de duzentos e oitenta milhões de reais, viabilizou a abertura da
              vertical farmacêutica, com obtenção de certificação GDP (Good Distribution Practice) e
              início da distribuição hospitalar para quatorze clientes industriais e hospitalares,
              alcançando OTIF de 99,8 por cento na operação especializada.
            </p>
            <h3 style={h3Style}>2026 — Doze hubs e plataforma aberta</h3>
            <p>
              A Navor encerrou 2025 com doze hubs ativos, quatro centros de fulfillment automatizados,
              oitocentos e vinte veículos e a publicação da primeira versão pública da API Navor OS.
              Estudos preliminares de expansão para o Mercosul foram iniciados, com priorização de
              Argentina e Uruguai como mercados-alvo de 2027.
            </p>

            <h2 id="estrutura" style={h2Style}>6. Estrutura operacional</h2>
            <p>
              A operação se organiza em quatro pilares:
            </p>
            <ul style={{ paddingLeft: 22 }}>
              <li><strong style={{ color: 'var(--branco)' }}>Centros logísticos (CLs):</strong> doze hubs ativos, totalizando 340.000 m² de armazenagem operacional. O hub flagship em Cajamar concentra 68.000 m² com 32 docas e operação totalmente automatizada.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Frota:</strong> 820 veículos próprios ou dedicados, divididos em rodoviária pesada, carga refrigerada, frota urbana e linhas multimodais com integração rodoviária-fluvial.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Tecnologia (Navor OS):</strong> plataforma proprietária que unifica WMS (gestão de armazém), TMS (gestão de transporte), OMS (gestão de pedidos) e BI operacional, com APIs RESTful e SDKs para Node.js e Python.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Pessoas:</strong> mais de 2.400 colaboradores diretos, sendo 14 por cento mulheres motoristas (média do setor: 1,8 por cento) e 78 por cento de promoção interna.</li>
            </ul>

            <h2 id="lideranca" style={h2Style}>7. Liderança</h2>
            <p>
              O time executivo combina experiência em supply chain, tecnologia, finanças e
              operações industriais, com passagem por empresas como Loggi, DHL, McKinsey & Company,
              Stone, Nubank, Salesforce e indústrias de capital aberto. O conteúdo detalhado dos
              perfis de liderança e executivos sêniores está disponível na página
              {' '}<Link href="/empresa#lideranca">Liderança</Link>.
            </p>

            <h2 id="cultura" style={h2Style}>8. Cultura e pessoas</h2>
            <p>
              A Navor mantém programa formal de desenvolvimento profissional, a Navor Academy, com
              mais de mil e duzentos colaboradores formados desde 2020. O programa &quot;Volante
              Igual&quot; fomenta a inclusão de mulheres na função de motorista profissional, com
              meta declarada de trinta por cento de motoristas mulheres até 2028. A avaliação anual
              de cultura supera nota 4,7 em plataforma pública de avaliação.
            </p>

            <h2 id="certificacoes" style={h2Style}>9. Certificações e compliance</h2>
            <p>A operação Navor mantém as seguintes certificações ativas:</p>
            <ul style={{ paddingLeft: 22 }}>
              <li>ISO 9001 — Sistema de gestão da qualidade.</li>
              <li>ISO 27001 — Sistema de gestão da segurança da informação.</li>
              <li>GDP (Good Distribution Practice) — Distribuição farmacêutica.</li>
              <li>SASSMAQ — Sistema de Avaliação de Saúde, Segurança, Meio Ambiente e Qualidade para transporte de produtos químicos.</li>
              <li>OEA — Operador Econômico Autorizado, na modalidade segurança.</li>
              <li>Conformidade LGPD — Programa de privacidade documentado e auditado anualmente.</li>
            </ul>

            <h2 id="esg" style={h2Style}>10. ESG e responsabilidade</h2>
            <p>
              A Navor publica anualmente o relatório ESG com indicadores ambientais, sociais e de
              governança auditados. Compromissos públicos vigentes incluem: redução de cinquenta por
              cento das emissões diretas de carbono associadas à frota própria até 2030, com substituição
              progressiva por veículos híbridos e elétricos; reaproveitamento de noventa e dois por
              cento dos pallets em operação por meio do programa Navor Loop; e ampliação da diversidade
              de gênero em posições operacionais. A governança é supervisionada por conselho com
              quatro conselheiros independentes e três comitês permanentes (auditoria, gente e
              estratégia).
            </p>

            <h2 id="dados-legais" style={h2Style}>11. Identificação legal</h2>
            <ul style={{ paddingLeft: 22 }}>
              <li><strong style={{ color: 'var(--branco)' }}>Razão social:</strong> {siteConfig.legalName}</li>
              <li><strong style={{ color: 'var(--branco)' }}>Nome fantasia:</strong> {siteConfig.name}</li>
              <li><strong style={{ color: 'var(--branco)' }}>CNPJ:</strong> 00.000.000/0001-00 (a confirmar)</li>
              <li><strong style={{ color: 'var(--branco)' }}>Inscrição estadual:</strong> a confirmar</li>
              <li><strong style={{ color: 'var(--branco)' }}>Sede:</strong> {siteConfig.contact.address}</li>
              <li><strong style={{ color: 'var(--branco)' }}>Encarregado de Dados (DPO/LGPD):</strong> <a href={`mailto:${siteConfig.contact.dpoEmail}`}>{siteConfig.contact.dpoEmail}</a></li>
            </ul>

            <h2 id="contato" style={h2Style}>12. Canais de contato</h2>
            <ul style={{ paddingLeft: 22 }}>
              <li><strong style={{ color: 'var(--branco)' }}>Comercial:</strong> <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a></li>
              <li><strong style={{ color: 'var(--branco)' }}>Telefone central:</strong> <a href={`tel:${siteConfig.contact.phone.replace(/\D/g, '')}`}>{siteConfig.contact.phone}</a></li>
              <li><strong style={{ color: 'var(--branco)' }}>Privacidade e LGPD:</strong> <a href={`mailto:${siteConfig.contact.dpoEmail}`}>{siteConfig.contact.dpoEmail}</a></li>
              <li><strong style={{ color: 'var(--branco)' }}>Imprensa:</strong> via {' '}<Link href="/contato">página de contato</Link>.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Investidores:</strong> via {' '}<Link href="/contato">página de contato</Link>.</li>
            </ul>

            <p style={{ marginTop: 56, fontSize: 14, color: 'var(--cinza-med)' }}>
              Última atualização: {lastUpdated}.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
