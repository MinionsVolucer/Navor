import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Centro logístico Navor',
  description: '12 hubs logísticos Navor com automação WMS, mezaninos, sorters e zonas térmicas. 340.000 m² de armazenagem operacional.',
};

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
            <h1>Hubs projetados como <span className="text-grad">data centers</span> só que para carga física.</h1>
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
          <div className="grid-4">
            <div className="stat-box reveal"><div className="stat-num">12</div><div className="stat-label">Hubs operacionais</div></div>
            <div className="stat-box reveal"><div className="stat-num">340<span className="unit">k</span></div><div className="stat-label">m² totais</div></div>
            <div className="stat-box reveal"><div className="stat-num">186</div><div className="stat-label">Docas operacionais</div></div>
            <div className="stat-box reveal"><div className="stat-num">4</div><div className="stat-label">Centros automatizados</div></div>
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
                  <div><h4>Pé direito 12-14m</h4><p>Capacidade de verticalização com porta-paletes drive-in, drive-through e push-back.</p></div>
                </div>
                <div className="feature-row">
                  <div className="feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg></div>
                  <div><h4>Docas niveladoras</h4><p>Cross-docking direto, segregação de inbound e outbound, abrigos de carga.</p></div>
                </div>
                <div className="feature-row">
                  <div className="feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg></div>
                  <div><h4>Pisos PISO B com chapisco</h4><p>Aderência para AGVs e empilhadeiras elétricas, planicidade controlada por laser.</p></div>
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
                <div style={{ background: 'rgba(0,0,0,.3)', borderRadius: 12, padding: 16, border: '1px solid rgba(255,255,255,.05)' }}>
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
            <h2>Cada hub é configurado para o cliente não o contrário.</h2>
          </div>

          <div className="grid-3">
            <div className="card reveal"><div className="card-icon cyan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg></div><h3>Carga seca</h3><p>SKUs gerais, eletrônicos, têxteis, brinquedos, livros. Picking unitário e por caixa, com inventário cíclico contínuo.</p></div>
            <div className="card reveal"><div className="card-icon" style={{ background: 'rgba(0,194,255,.1)', color: 'var(--ciano)' }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L4 7v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V7l-8-5z" /></svg></div><h3>Cadeia fria 2–8°C</h3><p>Câmaras frias certificadas GDP. Monitoramento contínuo por sensores IoT, alarme em desvio {'>'} 0,3°C.</p></div>
            <div className="card reveal"><div className="card-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg></div><h3>Carga alfandegada</h3><p>Hubs em Itajaí/SC e Cajamar/SP operam como recintos especiais. Desembaraço e DUE eletrônico integrados.</p></div>
            <div className="card reveal"><div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg></div><h3>Carga controlada</h3><p>Defensivos, químicos classe ADR. Cells dedicadas com ventilação, contenção e treinamento NR-20.</p></div>
            <div className="card reveal"><div className="card-icon" style={{ background: 'rgba(255,107,26,.1)', color: 'var(--laranja)' }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" /></svg></div><h3>Carga premium / valor alto</h3><p>Sala-cofre com biometria, câmeras 4K com IA, lacre serializado. Apólice contratada para joalherias e eletrônicos high-end.</p></div>
            <div className="card reveal"><div className="card-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg></div><h3>Operação white-label</h3><p>Embalagem, etiqueta e brindes com identidade do cliente. Para D2C premium e marcas que cuidam da unboxing experience.</p></div>
          </div>
        </div>
      </section>

      <section id="hubs">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Rede Navor</div>
            <h2>12 hubs em operação cobertura nacional.</h2>
            <p>Operação direta nos 12 hubs próprios, mais cobertura em 27 UFs via parceiros Navor Ready.</p>
          </div>

          <div className="hub-list">
            <div className="hub-item flagship reveal"><div className="hub-pin">SP</div><div><div className="hub-name">Cajamar · HUB Flagship</div><div className="hub-meta">68.000 m² · 32 docas · automatizado</div></div><div className="hub-tag">FLAGSHIP</div></div>
            <div className="hub-item reveal"><div className="hub-pin">SP</div><div><div className="hub-name">Embu das Artes</div><div className="hub-meta">28.000 m² · 18 docas</div></div><div className="hub-tag">ATIVO</div></div>
            <div className="hub-item reveal"><div className="hub-pin">RJ</div><div><div className="hub-name">Duque de Caxias</div><div className="hub-meta">32.000 m² · 22 docas</div></div><div className="hub-tag">ATIVO</div></div>
            <div className="hub-item reveal"><div className="hub-pin">MG</div><div><div className="hub-name">Contagem</div><div className="hub-meta">25.000 m² · 16 docas</div></div><div className="hub-tag">ATIVO</div></div>
            <div className="hub-item reveal"><div className="hub-pin">PR</div><div><div className="hub-name">Curitiba</div><div className="hub-meta">22.000 m² · 14 docas</div></div><div className="hub-tag">ATIVO</div></div>
            <div className="hub-item reveal"><div className="hub-pin">RS</div><div><div className="hub-name">Canoas</div><div className="hub-meta">24.000 m² · 14 docas</div></div><div className="hub-tag">ATIVO</div></div>
            <div className="hub-item reveal"><div className="hub-pin">SC</div><div><div className="hub-name">Itajaí · Alfandegado</div><div className="hub-meta">18.000 m² · 12 docas</div></div><div className="hub-tag">ATIVO</div></div>
            <div className="hub-item reveal"><div className="hub-pin">BA</div><div><div className="hub-name">Simões Filho</div><div className="hub-meta">26.000 m² · 16 docas</div></div><div className="hub-tag">ATIVO</div></div>
            <div className="hub-item reveal"><div className="hub-pin">PE</div><div><div className="hub-name">Jaboatão dos Guararapes</div><div className="hub-meta">20.000 m² · 12 docas</div></div><div className="hub-tag">ATIVO</div></div>
            <div className="hub-item reveal"><div className="hub-pin">CE</div><div><div className="hub-name">Maracanaú</div><div className="hub-meta">18.000 m² · 12 docas</div></div><div className="hub-tag">ATIVO</div></div>
            <div className="hub-item reveal"><div className="hub-pin">DF</div><div><div className="hub-name">Brasília · Ceilândia</div><div className="hub-meta">16.000 m² · 10 docas</div></div><div className="hub-tag">ATIVO</div></div>
            <div className="hub-item reveal"><div className="hub-pin">AM</div><div><div className="hub-name">Manaus · ZFM</div><div className="hub-meta">22.000 m² · 12 docas</div></div><div className="hub-tag">ATIVO</div></div>
          </div>
        </div>
      </section>

      <section className="dark">
        <div className="container">
          <div className="section-head center reveal">
            <div className="eyebrow">Como escolhemos o hub certo para você</div>
            <h2>Não vendemos m². Vendemos malha.</h2>
          </div>

          <div className="process-steps">
            <div className="process-step reveal"><h4>Mapa de origens/destinos</h4><p>Analisamos seu fluxo histórico de pedidos por região, picos sazonais e janelas de entrega exigidas.</p></div>
            <div className="process-step reveal"><h4>Simulação de cenários</h4><p>Comparamos 3-5 configurações de malha (hub central, hub-spoke, multi-CD regional) com OTIF e custo simulados.</p></div>
            <div className="process-step reveal"><h4>Recomendação</h4><p>Apresentamos a malha ideal, com hub primário e secundários, estimativa de lead time por CEP e SLA contratual.</p></div>
            <div className="process-step reveal"><h4>Implementação</h4><p>Alocação de espaço dedicado, ramp-up de 30 dias com hyper-care, contrato em vigor.</p></div>
          </div>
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
