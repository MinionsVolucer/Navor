import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TrackingSection from '@/components/TrackingSection';
import CtaBanner from '@/components/CtaBanner';
import { buildPageMetadata } from '@/shared/seo/metadata';

export const metadata = buildPageMetadata({
  title: 'Navor — Inteligência logística em movimento',
  description:
    'Centros logísticos, fulfillment e distribuição operados por dados. Para empresas que tratam logística como vantagem competitiva.',
  path: '/',
  titleAbsolute: true,
});

export default function HomePage() {
  return (
    <>
      <Header />

      <section className="hero" id="home">
        <div className="grid-bg"></div>
        <div className="hero-bg" aria-hidden="true">
          <svg viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00C2FF" stopOpacity="0" />
                <stop offset="50%" stopColor="#00C2FF" stopOpacity=".8" />
                <stop offset="100%" stopColor="#FF6B1A" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="routeGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1E5AA8" stopOpacity="0" />
                <stop offset="50%" stopColor="#1E5AA8" stopOpacity=".6" />
                <stop offset="100%" stopColor="#1E5AA8" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M-50 600 Q 400 300 800 450 T 1500 200" stroke="url(#routeGrad)" strokeWidth="1.5" fill="none" strokeDasharray="6 4">
              <animate attributeName="stroke-dashoffset" from="0" to="-100" dur="8s" repeatCount="indefinite" />
            </path>
            <path d="M-50 200 Q 500 500 900 350 T 1500 600" stroke="url(#routeGrad2)" strokeWidth="1" fill="none" strokeDasharray="4 4">
              <animate attributeName="stroke-dashoffset" from="0" to="100" dur="12s" repeatCount="indefinite" />
            </path>
            <g>
              <circle cx="200" cy="400" r="3" fill="#00C2FF" />
              <circle cx="200" cy="400" r="3" fill="#00C2FF" opacity="0.4">
                <animate attributeName="r" from="3" to="30" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" from="0.6" to="0" dur="2s" repeatCount="indefinite" />
              </circle>
              <circle cx="800" cy="450" r="3" fill="#FF6B1A" />
              <circle cx="800" cy="450" r="3" fill="#FF6B1A" opacity="0.4">
                <animate attributeName="r" from="3" to="30" dur="2.4s" repeatCount="indefinite" begin="0.5s" />
                <animate attributeName="opacity" from="0.6" to="0" dur="2.4s" repeatCount="indefinite" begin="0.5s" />
              </circle>
              <circle cx="1200" cy="300" r="3" fill="#00C2FF" />
              <circle cx="1200" cy="300" r="3" fill="#00C2FF" opacity="0.4">
                <animate attributeName="r" from="3" to="30" dur="2.8s" repeatCount="indefinite" begin="1s" />
                <animate attributeName="opacity" from="0.6" to="0" dur="2.8s" repeatCount="indefinite" begin="1s" />
              </circle>
            </g>
          </svg>
        </div>

        <div className="container">
          <div className="hero-inner">
            <div className="hero-content">
              <div className="eyebrow">Operador logístico tecnológico</div>
              <h1>Inteligência logística <span className="accent">em movimento.</span></h1>
              <p className="lead">Centros logísticos, fulfillment e distribuição operados por dados para empresas que tratam logística como vantagem competitiva, não como custo.</p>
              <div className="hero-ctas">
                <Link href="/contato" className="btn btn-primary">Falar com especialista <span className="btn-arrow">→</span></Link>
                <Link href="/tecnologia" className="btn btn-ghost">Ver plataforma</Link>
              </div>

              <div className="hero-kpis">
                <div className="kpi-cell">
                  <div className="kpi-num"><span data-counter="99.2">0</span><span className="kpi-suffix">%</span></div>
                  <div className="kpi-label">OTIF MÉDIO</div>
                </div>
                <div className="kpi-cell">
                  <div className="kpi-num">{'<'}<span data-counter="24">0</span><span className="kpi-suffix">h</span></div>
                  <div className="kpi-label">LEAD TIME SP–RJ</div>
                </div>
                <div className="kpi-cell">
                  <div className="kpi-num"><span data-counter="2400">0</span><span className="kpi-suffix">+</span></div>
                  <div className="kpi-label">SKUs ATIVOS</div>
                </div>
                <div className="kpi-cell">
                  <div className="kpi-num"><span data-counter="12">0</span></div>
                  <div className="kpi-label">HUBS OPERACIONAIS</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="trusted">
        <div className="container">
          <div className="trusted-label">EMPRESAS QUE OPERAM COM A NAVOR</div>
          <div className="trusted-marquee">
            <div className="trusted-track">
              <div className="trusted-logo"><img src="/Imagens/navor-logo.svg" alt="Vektra Indústria" width="170" height="36" loading="lazy" /></div>
              <div className="trusted-logo"><img src="/Imagens/navor-logo.svg" alt="Norda E-Comm" width="170" height="36" loading="lazy" /></div>
              <div className="trusted-logo"><img src="/Imagens/navor-logo.svg" alt="Atlântida Farma" width="170" height="36" loading="lazy" /></div>
              <div className="trusted-logo"><img src="/Imagens/navor-logo.svg" alt="Metrix Retail" width="170" height="36" loading="lazy" /></div>
              <div className="trusted-logo"><img src="/Imagens/navor-logo.svg" alt="Fusion Foods" width="170" height="36" loading="lazy" /></div>
              <div className="trusted-logo"><img src="/Imagens/navor-logo.svg" alt="Âmbar D2C" width="170" height="36" loading="lazy" /></div>
              <div className="trusted-logo"><img src="/Imagens/navor-logo.svg" alt="Cliente 7" width="170" height="36" loading="lazy" /></div>
              <div className="trusted-logo"><img src="/Imagens/navor-logo.svg" alt="Cliente 8" width="170" height="36" loading="lazy" /></div>
              <div className="trusted-logo" aria-hidden="true"><img src="/Imagens/navor-logo.svg" alt="" width="170" height="36" loading="lazy" /></div>
              <div className="trusted-logo" aria-hidden="true"><img src="/Imagens/navor-logo.svg" alt="" width="170" height="36" loading="lazy" /></div>
              <div className="trusted-logo" aria-hidden="true"><img src="/Imagens/navor-logo.svg" alt="" width="170" height="36" loading="lazy" /></div>
              <div className="trusted-logo" aria-hidden="true"><img src="/Imagens/navor-logo.svg" alt="" width="170" height="36" loading="lazy" /></div>
              <div className="trusted-logo" aria-hidden="true"><img src="/Imagens/navor-logo.svg" alt="" width="170" height="36" loading="lazy" /></div>
              <div className="trusted-logo" aria-hidden="true"><img src="/Imagens/navor-logo.svg" alt="" width="170" height="36" loading="lazy" /></div>
              <div className="trusted-logo" aria-hidden="true"><img src="/Imagens/navor-logo.svg" alt="" width="170" height="36" loading="lazy" /></div>
              <div className="trusted-logo" aria-hidden="true"><img src="/Imagens/navor-logo.svg" alt="" width="170" height="36" loading="lazy" /></div>
            </div>
          </div>
        </div>
      </section>

      <section id="servicos">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">O que fazemos</div>
            <h2>Operação logística completa, sob uma única infraestrutura.</h2>
            <p>Da estocagem inteligente à entrega final monitorada por dados verticalizamos cada etapa para entregar previsibilidade, escala e velocidade.</p>
          </div>

          <div className="services-grid">
            <Link href="/centro-logistico" className="service-card reveal">
              <div className="service-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="8" width="18" height="13" rx="1" /><path d="M3 8l9-5 9 5" /><path d="M9 14h6" /></svg></div>
              <h3>Centro logístico</h3>
              <p>Hubs estratégicos com automação WMS, mezaninos e capacidade de operar SKUs complexos em alta cadência.</p>
              <span className="service-link">Conhecer hubs <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" /></svg></span>
            </Link>

            <Link href="/armazenagem" className="service-card reveal">
              <div className="service-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg></div>
              <h3>Armazenagem inteligente</h3>
              <p>Picking por luz e voz, inventário cíclico com acurácia ≥ 99,7% e zonas térmicas para cargas críticas.</p>
              <span className="service-link">Ver capacidades <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" /></svg></span>
            </Link>

            <Link href="/distribuicao" className="service-card reveal">
              <div className="service-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="6" cy="18" r="2" /><circle cx="18" cy="18" r="2" /><path d="M2 18V8a1 1 0 0 1 1-1h11v11M14 9h4l4 4v5h-2" /></svg></div>
              <h3>Distribuição & last mile</h3>
              <p>Frota dedicada com telemetria, ETA dinâmico em 15s e cobertura nacional via malha multimodal.</p>
              <span className="service-link">Ver malha <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" /></svg></span>
            </Link>

            <Link href="/transporte" className="service-card reveal">
              <div className="service-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h18M3 6h18M3 18h18" /></svg></div>
              <h3>Transporte multimodal</h3>
              <p>Rodoviário, fluvial e aéreo. Carga refrigerada, controlada e granel com SLA contratual robusto.</p>
              <span className="service-link">Ver modais <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" /></svg></span>
            </Link>

            <Link href="/fulfillment" className="service-card reveal">
              <div className="service-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" /></svg></div>
              <h3>Fulfillment B2B & D2C</h3>
              <p>Operação white-label, embalagem com identidade do cliente e integração nativa com Shopify, VTEX e Magento.</p>
              <span className="service-link">Ver integrações <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" /></svg></span>
            </Link>

            <Link href="/tecnologia" className="service-card reveal">
              <div className="service-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 9h6v6H9z" /><path d="M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4" /></svg></div>
              <h3>Navor OS · Plataforma</h3>
              <p>WMS, TMS, OMS e BI em uma única plataforma. API-first, com SDKs em Node.js e Python.</p>
              <span className="service-link">Ver tecnologia <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" /></svg></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="platform" id="plataforma">
        <div className="container">
          <div className="platform-inner">
            <div className="reveal">
              <div className="eyebrow">Navor OS</div>
              <h2 style={{ fontSize: 'clamp(32px,4vw,44px)', marginBottom: 18 }}>A plataforma que opera sua logística como um produto.</h2>
              <p style={{ fontSize: 17, color: 'var(--cinza-med)', maxWidth: 520 }}>Um único sistema unifica WMS, TMS, OMS e BI. APIs documentadas, webhooks em todos os eventos críticos e SDKs oficiais em Node.js e Python.</p>

              <div className="platform-features">
                <div className="feature-item">
                  <div className="feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg></div>
                  <div className="feature-text"><h3>Visibilidade em tempo real</h3><p>Telemetria atualizada a cada 15 segundos. ETA dinâmico com base em trânsito, clima e janela.</p></div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg></div>
                  <div className="feature-text"><h3>Integração API-first</h3><p>OpenAPI 3.1, autenticação OAuth2, webhooks idempotentes. Conecte em horas não em meses.</p></div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg></div>
                  <div className="feature-text"><h3>Business intelligence nativo</h3><p>Dashboards executivos, export em CSV/Parquet, conexão direta com Looker, Power BI e Tableau.</p></div>
                </div>
              </div>

              <Link href="/tecnologia" className="btn btn-primary" style={{ marginTop: 36 }}>Conhecer Navor OS <span className="btn-arrow">→</span></Link>
            </div>

            <div className="reveal">
              <div className="platform-screen">
                <div className="screen-header">
                  <div className="screen-tabs">
                    <div className="screen-tab active">Operação</div>
                    <div className="screen-tab">Pedidos</div>
                    <div className="screen-tab">Frota</div>
                    <div className="screen-tab">Relatórios</div>
                  </div>
                  <div className="screen-search mono">$ navor-cli status --live</div>
                </div>
                <div className="screen-grid">
                  <div className="screen-card">
                    <div className="screen-card-label">OTIF (30 DIAS)</div>
                    <div className="screen-card-value">99,4<span style={{ fontSize: 18, color: 'var(--laranja)' }}>%</span></div>
                    <div className="screen-bar"><div className="screen-bar-fill" style={{ width: '99%' }}></div></div>
                  </div>
                  <div className="screen-card">
                    <div className="screen-card-label">OCT MÉDIO</div>
                    <div className="screen-card-value">38<span style={{ fontSize: 18, color: 'var(--cinza-med)' }}>min</span></div>
                    <div className="screen-bar"><div className="screen-bar-fill" style={{ width: '72%' }}></div></div>
                  </div>
                  <div className="screen-card">
                    <div className="screen-card-label">FROTA EM ROTA</div>
                    <div className="screen-card-value">214<span style={{ fontSize: 14, color: 'var(--verde)' }}>+8</span></div>
                    <div className="screen-bar"><div className="screen-bar-fill" style={{ width: '85%' }}></div></div>
                  </div>
                  <div className="screen-card">
                    <div className="screen-card-label">CUSTO/PEDIDO</div>
                    <div className="screen-card-value">R$6,82<span style={{ fontSize: 14, color: 'var(--verde)' }}>-3%</span></div>
                    <div className="screen-bar"><div className="screen-bar-fill" style={{ width: '42%' }}></div></div>
                  </div>
                </div>
                <div className="screen-chart">
                  <svg viewBox="0 0 360 96" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="chartGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#FF6B1A" stopOpacity=".4" />
                        <stop offset="100%" stopColor="#FF6B1A" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d="M0 70 L40 60 L80 65 L120 45 L160 50 L200 30 L240 38 L280 20 L320 25 L360 12 L360 96 L0 96 Z" fill="url(#chartGrad)" />
                    <path d="M0 70 L40 60 L80 65 L120 45 L160 50 L200 30 L240 38 L280 20 L320 25 L360 12" stroke="#FF6B1A" strokeWidth="1.5" fill="none" />
                    <path d="M0 78 L40 75 L80 80 L120 70 L160 72 L200 58 L240 60 L280 50 L320 52 L360 42" stroke="#00C2FF" strokeWidth="1.5" fill="none" strokeDasharray="3 3" opacity=".7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="diff-panel-head reveal">
            <div className="diff-panel-title">
              <div className="eyebrow">Diferenciais Navor</div>
              <h2>6 pilares que sustentam uma<br />operação premium.</h2>
            </div>
            <div className="diff-panel-intro">
              <p>Tecnologia, visibilidade e automação para transformar sua logística em uma vantagem competitiva.</p>
            </div>
          </div>
          <div className="dv5-columns reveal">
            <div className="dv5-col dv5-col-1" style={{ '--i': 0 }} tabIndex={0}>
              <div className="dv5-col-inner">
                <div className="dv5-col-num">01</div>
                <div className="dv5-col-vertical">TECNOLOGIA</div>
                <div className="dv5-col-body">
                  <h3>Plataforma proprietária</h3>
                  <p>WMS, TMS, OMS e BI unificados. APIs RESTful, webhooks e SDKs oficiais em Node.js e Python.</p>
                </div>
              </div>
            </div>
            <div className="dv5-col dv5-col-2" style={{ '--i': 1 }} tabIndex={0}>
              <div className="dv5-col-inner">
                <div className="dv5-col-num">02</div>
                <div className="dv5-col-vertical">VISIBILIDADE</div>
                <div className="dv5-col-body">
                  <h3>Rastreamento em 15s</h3>
                  <p>Telemetria contínua e ETA dinâmico recalculado por trânsito e clima, com tracking white-label.</p>
                </div>
              </div>
            </div>
            <div className="dv5-col dv5-col-3" style={{ '--i': 2 }} tabIndex={0}>
              <div className="dv5-col-inner">
                <div className="dv5-col-num">03</div>
                <div className="dv5-col-vertical">AUTOMAÇÃO</div>
                <div className="dv5-col-body">
                  <h3>Armazém automatizado</h3>
                  <p>Picking por luz e voz, AGVs em hubs flagship, sorter automático e drones de inventário.</p>
                </div>
              </div>
            </div>
            <div className="dv5-col dv5-col-4" style={{ '--i': 3 }} tabIndex={0}>
              <div className="dv5-col-inner">
                <div className="dv5-col-num">04</div>
                <div className="dv5-col-vertical">OPERAÇÃO 24/7</div>
                <div className="dv5-col-body">
                  <h3>Torre de controle</h3>
                  <p>Equipe própria monitorando exceções, com SLA de resposta a anomalias em menos de 5 minutos.</p>
                </div>
              </div>
            </div>
            <div className="dv5-col dv5-col-5" style={{ '--i': 4 }} tabIndex={0}>
              <div className="dv5-col-inner">
                <div className="dv5-col-num">05</div>
                <div className="dv5-col-vertical">EFICIÊNCIA</div>
                <div className="dv5-col-body">
                  <h3>8 KPIs contratuais</h3>
                  <p>OTIF, OCT, ODD, acurácia, custo por pedido, lead time, reverso e NPS reportados mensalmente.</p>
                </div>
              </div>
            </div>
            <div className="dv5-col dv5-col-6" style={{ '--i': 5 }} tabIndex={0}>
              <div className="dv5-col-inner">
                <div className="dv5-col-num">06</div>
                <div className="dv5-col-vertical">CUSTOMIZAÇÃO</div>
                <div className="dv5-col-body">
                  <h3>Squad por vertical</h3>
                  <p>Time dedicado para farma, alimentos, eletrônicos, fashion e D2C com onboarding em 60 dias.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cases" id="cases">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Cases & resultados</div>
            <h2>Operações reais, métricas comprovadas.</h2>
            <p>Resultados de clientes ativos com mais de 18 meses de relacionamento Navor.</p>
          </div>
          <div className="cases-grid">
            <article className="case-card reveal">
              <span className="case-tag">E-commerce</span>
              <div className="case-metric">-38<span className="unit">%</span></div>
              <h3>Lead time reduzido em peak season</h3>
              <p>Marketplace de eletrônicos com 1.2M pedidos/ano passou de 4,2 para 2,6 dias úteis SP–capital após migração para o hub Cajamar.</p>
              <div className="case-footer"><span className="mono">12.000 SKUs</span> · <span className="mono">9 meses de operação</span></div>
            </article>
            <article className="case-card reveal">
              <span className="case-tag">Indústria farma</span>
              <div className="case-metric">99,8<span className="unit">%</span></div>
              <h3>OTIF em distribuição regulada</h3>
              <p>Operação GDP-certificada para 14 distribuidoras hospitalares, com câmara fria 2–8°C e rastreabilidade serial por lote.</p>
              <div className="case-footer"><span className="mono">+820 entregas/mês</span> · <span className="mono">ANVISA compliant</span></div>
            </article>
            <article className="case-card reveal">
              <span className="case-tag">D2C premium</span>
              <div className="case-metric">+62<span className="unit">pts</span></div>
              <h3>NPS de destinatário final</h3>
              <p>Marca D2C de bens de consumo elevou NPS de 24 para 86 após adoção do fulfillment white-label com embalagem proprietária.</p>
              <div className="case-footer"><span className="mono">38.000 pedidos/mês</span> · <span className="mono">14 estados atendidos</span></div>
            </article>
          </div>
          <div className="text-center" style={{ marginTop: 48 }}><Link href="/cases" className="btn btn-ghost">Ver todos os cases <span className="btn-arrow">→</span></Link></div>
        </div>
      </section>

      <TrackingSection />

      <section id="cobertura">
        <div className="container">
          <div className="coverage-inner">
            <div className="reveal">
              <div className="eyebrow">Cobertura Nacional</div>
              <h2 style={{ fontSize: 'clamp(32px,4vw,44px)', marginBottom: 18 }}>Uma malha logística construída para escalar com você.</h2>
              <p style={{ fontSize: 17, color: 'var(--cinza-med)', maxWidth: 520 }}>12 hubs operacionais, 4 centros de fulfillment automatizados e cobertura em todas as 27 unidades federativas via parceiros certificados Navor Ready.</p>
              <div className="coverage-stats">
                <div className="coverage-stat"><div className="coverage-stat-num">12</div><div className="coverage-stat-label">Hubs operacionais</div></div>
                <div className="coverage-stat"><div className="coverage-stat-num">340<span className="unit">k</span></div><div className="coverage-stat-label">m² de armazenagem</div></div>
                <div className="coverage-stat"><div className="coverage-stat-num">820<span className="unit">+</span></div><div className="coverage-stat-label">Veículos na frota</div></div>
                <div className="coverage-stat"><div className="coverage-stat-num">27</div><div className="coverage-stat-label">UFs atendidas</div></div>
              </div>
            </div>
            <div className="coverage-list reveal">
              <div className="coverage-list-header">
                <span className="mono" style={{ fontSize: 11, color: 'var(--cinza-med)', letterSpacing: '.1em' }}>REDE NAVOR · 12 HUBS ATIVOS</span>
              </div>
              <div className="coverage-hubs">
                <div className="coverage-hub flagship"><span className="coverage-hub-uf">SP</span><span className="coverage-hub-name">Cajamar · Hub Flagship</span><span className="coverage-hub-tag">FLAGSHIP</span></div>
                <div className="coverage-hub"><span className="coverage-hub-uf">SP</span><span className="coverage-hub-name">Embu das Artes</span><span className="coverage-hub-tag">ATIVO</span></div>
                <div className="coverage-hub"><span className="coverage-hub-uf">RJ</span><span className="coverage-hub-name">Duque de Caxias</span><span className="coverage-hub-tag">ATIVO</span></div>
                <div className="coverage-hub"><span className="coverage-hub-uf">MG</span><span className="coverage-hub-name">Contagem</span><span className="coverage-hub-tag">ATIVO</span></div>
                <div className="coverage-hub"><span className="coverage-hub-uf">PR</span><span className="coverage-hub-name">Curitiba</span><span className="coverage-hub-tag">ATIVO</span></div>
                <div className="coverage-hub"><span className="coverage-hub-uf">RS</span><span className="coverage-hub-name">Canoas</span><span className="coverage-hub-tag">ATIVO</span></div>
                <div className="coverage-hub"><span className="coverage-hub-uf">SC</span><span className="coverage-hub-name">Itajaí · Alfandegado</span><span className="coverage-hub-tag">ATIVO</span></div>
                <div className="coverage-hub"><span className="coverage-hub-uf">BA</span><span className="coverage-hub-name">Simões Filho</span><span className="coverage-hub-tag">ATIVO</span></div>
                <div className="coverage-hub"><span className="coverage-hub-uf">PE</span><span className="coverage-hub-name">Jaboatão</span><span className="coverage-hub-tag">ATIVO</span></div>
                <div className="coverage-hub"><span className="coverage-hub-uf">CE</span><span className="coverage-hub-name">Maracanaú</span><span className="coverage-hub-tag">ATIVO</span></div>
                <div className="coverage-hub"><span className="coverage-hub-uf">DF</span><span className="coverage-hub-name">Brasília</span><span className="coverage-hub-tag">ATIVO</span></div>
                <div className="coverage-hub"><span className="coverage-hub-uf">AM</span><span className="coverage-hub-name">Manaus · ZFM</span><span className="coverage-hub-tag">ATIVO</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />

      <Footer />
    </>
  );
}
