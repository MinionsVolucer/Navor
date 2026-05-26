import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

import { buildPageMetadata } from '@/shared/seo/metadata';

export const metadata = buildPageMetadata({
  title: 'Centro logístico',
  description: '12 hubs logísticos Navor com automação WMS, mezaninos, sorters e zonas térmicas. 340.000 m² de armazenagem operacional.',
  path: '/centro-logistico',
});

const HUBS = [
  { uf: 'SP', name: 'Cajamar · Hub Flagship', meta: '68.000 m² · 32 docas · automatizado', status: 'FLAGSHIP', flagship: true },
  { uf: 'SP', name: 'Embu das Artes', meta: '28.000 m² · 18 docas', status: 'ATIVO' },
  { uf: 'RJ', name: 'Duque de Caxias', meta: '32.000 m² · 22 docas', status: 'ATIVO' },
  { uf: 'MG', name: 'Contagem', meta: '25.000 m² · 16 docas', status: 'ATIVO' },
  { uf: 'PR', name: 'Curitiba', meta: '22.000 m² · 14 docas', status: 'ATIVO' },
  { uf: 'RS', name: 'Canoas', meta: '24.000 m² · 14 docas', status: 'ATIVO' },
  { uf: 'SC', name: 'Itajaí · Alfandegado', meta: '18.000 m² · 12 docas', status: 'ATIVO' },
  { uf: 'BA', name: 'Simões Filho', meta: '26.000 m² · 16 docas', status: 'ATIVO' },
  { uf: 'PE', name: 'Jaboatão dos Guararapes', meta: '20.000 m² · 12 docas', status: 'ATIVO' },
  { uf: 'CE', name: 'Maracanaú', meta: '18.000 m² · 12 docas', status: 'ATIVO' },
  { uf: 'DF', name: 'Brasília · Ceilândia', meta: '16.000 m² · 10 docas', status: 'ATIVO' },
  { uf: 'AM', name: 'Manaus · ZFM', meta: '22.000 m² · 12 docas', status: 'ATIVO' },
];

export default function Page() {
  return (
    <>
      <Header />

      <section className="page-hero hero-centro">
        <div className="grid-bg"></div>
        <div className="container">
          <div className="page-hero-inner">
            <div className="breadcrumbs">
              <Link href="/">início</Link>
              <span>/</span>
              <Link href="/servicos">serviços</Link>
              <span>/</span>
              <span>centro logístico</span>
            </div>
            <div className="eyebrow">Centro logístico</div>
            <h1>Hubs projetados como <span className="text-grad">data centers</span> — só que para carga física.</h1>
            <p className="lead">12 centros estratégicos posicionados nos principais corredores logísticos do Brasil. Cada hub combina arquitetura industrial moderna, automação WMS e governança operacional 24/7.</p>
            <div className="page-hero-ctas">
              <Link href="/contato" className="btn btn-primary">Solicitar visita técnica <span className="btn-arrow">→</span></Link>
              <a href="#hubs" className="btn btn-ghost">Ver lista de hubs</a>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="reveal" style={{ maxWidth: 920, margin: '0 auto' }}>
            <div className="stat-strip" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
              <div><div className="stat-strip-num">12</div><div className="stat-strip-label">Hubs operacionais</div></div>
              <div><div className="stat-strip-num">340<span className="unit">k</span></div><div className="stat-strip-label">m² totais</div></div>
              <div><div className="stat-strip-num">186</div><div className="stat-strip-label">Docas operacionais</div></div>
              <div><div className="stat-strip-num">4</div><div className="stat-strip-label">Centros automatizados</div></div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="split">
            <div className="reveal">
              <div className="eyebrow">O que faz um centro Navor</div>
              <h2 style={{ fontSize: 'clamp(28px,3.5vw,40px)', marginBottom: 20 }}>Arquitetura industrial + governança digital.</h2>
              <p style={{ fontSize: 16, color: 'var(--cinza-med)' }}>Cada hub Navor é projetado para sustentar três variáveis de uma vez: volume operacional, complexidade de SKU e SLA contratual. A engenharia do espaço físico é tão pensada quanto a engenharia do software que orquestra o espaço.</p>

              <div style={{ marginTop: 32 }}>
                <div className="feature-row">
                  <div className="feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg></div>
                  <div><h4>Estrutura modular</h4><p>Mezaninos e zonas reconfiguráveis em até 72h conforme sazonalidade ou novo cliente.</p></div>
                </div>
                <div className="feature-row">
                  <div className="feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg></div>
                  <div><h4>Pé direito 12-14m</h4><p>Verticalização com porta-paletes drive-in, drive-through e push-back.</p></div>
                </div>
                <div className="feature-row">
                  <div className="feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg></div>
                  <div><h4>Docas niveladoras + pisos PISO B</h4><p>Cross-docking direto, aderência para AGVs e empilhadeiras elétricas, planicidade laser.</p></div>
                </div>
                <div className="feature-row">
                  <div className="feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg></div>
                  <div><h4>Energia redundante</h4><p>Geradores e UPS para operação ininterrupta. Painéis solares em 5 hubs ativos.</p></div>
                </div>
              </div>
            </div>

            <div className="reveal">
              <div className="dashboard" style={{ position: 'relative', inset: 'auto', height: 'auto' }}>
                <div className="dash-header">
                  <div className="dash-title"><span className="live-dot"></span>HUB-CAJ-01 · CAJAMAR</div>
                  <div className="dash-meta mono">14:32 UTC-3</div>
                </div>
                <div className="dash-stats">
                  <div className="dash-stat"><div className="dash-stat-label">OCUPAÇÃO</div><div className="dash-stat-value">84<span style={{ fontSize: 14, color: 'var(--cinza-med)' }}>%</span></div></div>
                  <div className="dash-stat"><div className="dash-stat-label">DOCAS ATIVAS</div><div className="dash-stat-value">28/32</div></div>
                  <div className="dash-stat"><div className="dash-stat-label">PEDIDOS HOJE</div><div className="dash-stat-value">9.142</div></div>
                </div>
                <div style={{ background: 'rgba(0,0,0,.3)', borderRadius: 12, padding: 16, border: '1px solid rgba(0,0,0,.5)' }}>
                  <div style={{ fontSize: 11, color: 'var(--cinza-med)', textTransform: 'uppercase', letterSpacing: '.08em', fontWeight: 600, marginBottom: 12 }}>CAPACIDADES ATIVAS</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontFamily: 'JetBrains Mono,monospace', fontSize: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--cinza-med)' }}>picking_voice</span><span style={{ color: 'var(--verde)' }}>● ATIVO</span></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--cinza-med)' }}>picking_light</span><span style={{ color: 'var(--verde)' }}>● ATIVO</span></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--cinza-med)' }}>agv_fleet</span><span style={{ color: 'var(--verde)' }}>● 24/24</span></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--cinza-med)' }}>sorter_main</span><span style={{ color: 'var(--verde)' }}>● 4.2K/h</span></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--cinza-med)' }}>drone_inventory</span><span style={{ color: 'var(--ciano)' }}>● SCAN</span></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--cinza-med)' }}>cold_chamber</span><span style={{ color: 'var(--verde)' }}>● 4°C</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Capacidades por tipo de operação</div>
            <h2>Cada hub é configurado para o cliente — não o contrário.</h2>
          </div>

          <div className="grid-2">
            <div className="card reveal" style={{ textAlign: 'left' }}>
              <div className="card-icon cyan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg></div>
              <h3>Carga seca + química/ADR</h3>
              <ul className="card-bullets">
                <li>SKUs gerais, eletrônicos, têxteis, brinquedos, livros</li>
                <li>Picking unitário e por caixa com inventário cíclico contínuo</li>
                <li>Defensivos e químicos classe ADR em cells dedicadas (NR-20)</li>
              </ul>
            </div>
            <div className="card reveal" style={{ textAlign: 'left' }}>
              <div className="card-icon" style={{ background: 'rgba(0,194,255,.1)', color: 'var(--ciano)' }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L4 7v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V7l-8-5z" /></svg></div>
              <h3>Cadeia fria 2–8°C</h3>
              <ul className="card-bullets">
                <li>Câmaras frias certificadas GDP</li>
                <li>Monitoramento contínuo IoT, alarme em desvio &gt; 0,3°C</li>
                <li>Antessala de transição e congelados -18°C disponíveis</li>
              </ul>
            </div>
            <div className="card reveal" style={{ textAlign: 'left' }}>
              <div className="card-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg></div>
              <h3>Carga alfandegada</h3>
              <ul className="card-bullets">
                <li>Hubs em Itajaí/SC e Cajamar/SP operam como recintos especiais</li>
                <li>Desembaraço e DUE eletrônico integrados</li>
                <li>Mercadoria importada com suspensão tributária</li>
              </ul>
            </div>
            <div className="card reveal" style={{ textAlign: 'left' }}>
              <div className="card-icon" style={{ background: 'rgba(255,107,26,.1)', color: 'var(--laranja)' }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" /></svg></div>
              <h3>Premium + white-label</h3>
              <ul className="card-bullets">
                <li>Sala-cofre com biometria, câmeras 4K com IA, lacre serializado</li>
                <li>Apólice para joalherias e eletrônicos high-end</li>
                <li>Embalagem, etiqueta e brindes com identidade do cliente (D2C)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="hubs">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Rede Navor</div>
            <h2>12 hubs em operação — cobertura nacional.</h2>
            <p>Operação direta nos 12 hubs próprios, mais cobertura em 27 UFs via parceiros Navor Ready.</p>
          </div>

          <div className="hub-table reveal">
            {HUBS.map((h, i) => (
              <div key={i} className={`hub-row${h.flagship ? ' flagship' : ''}`}>
                <div className="hub-uf">{h.uf}</div>
                <div className="hub-info">
                  <div className="hub-info-name">{h.name}</div>
                  <div className="hub-info-meta">{h.meta}</div>
                </div>
                <div className="hub-status">{h.status}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="dark">
        <div className="container">
          <div className="section-head center reveal">
            <div className="eyebrow">Como escolhemos o hub certo para você</div>
            <h2>Não vendemos m². Vendemos malha.</h2>
          </div>

          <ol className="milestones reveal" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
            <li>
              <div className="milestone-year">01</div>
              <div className="milestone-content">
                <div className="milestone-title">Mapa de origens/destinos</div>
                <div className="milestone-text">Analisamos seu fluxo histórico de pedidos, picos sazonais e janelas exigidas.</div>
              </div>
            </li>
            <li>
              <div className="milestone-year">02</div>
              <div className="milestone-content">
                <div className="milestone-title">Simulação de cenários</div>
                <div className="milestone-text">3-5 configurações de malha (hub central, hub-spoke, multi-CD) com OTIF e custo.</div>
              </div>
            </li>
            <li>
              <div className="milestone-year">03</div>
              <div className="milestone-content">
                <div className="milestone-title">Recomendação</div>
                <div className="milestone-text">Malha ideal, hub primário e secundários, lead time por CEP e SLA contratual.</div>
              </div>
            </li>
            <li>
              <div className="milestone-year">04</div>
              <div className="milestone-content">
                <div className="milestone-title">Implementação</div>
                <div className="milestone-text">Alocação dedicada, ramp-up de 30 dias com hyper-care, contrato em vigor.</div>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="page-cta reveal">
            <div>
              <h3>Quer visitar o hub Cajamar pessoalmente?</h3>
              <p>Promovemos tours técnicos mensais para diretores de Supply Chain. 2 horas de visita guiada com nosso COO.</p>
            </div>
            <Link href="/contato" className="btn btn-primary btn-lg">Agendar visita <span className="btn-arrow">→</span></Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
