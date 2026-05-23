import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Transporte multimodal Navor',
  description: 'Transporte rodoviário, fluvial e aéreo. Carga refrigerada, controlada e granel com SLA contratual robusto.',
};

export default function Page() {
  return (
    <>
      <Header />

      <section className="page-hero hero-transporte">
        <div className="grid-bg"></div>
        <div className="container">
          <div className="page-hero-inner">
            <div className="breadcrumbs">
              <Link href="/">início</Link>
              <span>/</span>
              <Link href="/servicos">serviços</Link>
              <span>/</span>
              <span>transporte</span>
            </div>
            <div className="eyebrow">Transporte multimodal</div>
            <h1>Modal certo para o desafio <span className="text-grad">certo.</span></h1>
            <p className="lead">Rodoviário próprio, fluvial e aéreo via parcerias certificadas. Carga refrigerada, controlada, granel ou high-value cada uma com fluxo, equipamento e governança dedicados.</p>
            <div className="page-hero-ctas">
              <Link href="/contato" className="btn btn-primary">Cotar frete <span className="btn-arrow">→</span></Link>
              <a href="#modais" className="btn btn-ghost">Ver modais</a>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="grid-4">
            <div className="stat-box reveal"><div className="stat-num">3</div><div className="stat-label">Modais ativos</div></div>
            <div className="stat-box reveal"><div className="stat-num">820<span className="unit">+</span></div><div className="stat-label">Veículos próprios</div></div>
            <div className="stat-box reveal"><div className="stat-num">12<span className="unit">M</span></div><div className="stat-label">km rodados/ano</div></div>
            <div className="stat-box reveal"><div className="stat-num">0,03<span className="unit">%</span></div><div className="stat-label">Taxa de avaria</div></div>
          </div>
        </div>
      </section>

      <section id="modais">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Modais disponíveis</div>
            <h2>Cada carga tem seu modal e seu fluxo Navor.</h2>
          </div>

          <div className="grid-3">
            <div className="card reveal"><div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="6" cy="18" r="2" /><circle cx="18" cy="18" r="2" /><path d="M2 18V8a1 1 0 0 1 1-1h11v11M14 9h4l4 4v5h-2" /></svg></div><h3>Rodoviário próprio</h3><p>Frota dedicada Navor (820+ veículos). Cavalos mecânicos, trucks, VUC e vans elétricas. 90% da operação.</p></div>
            <div className="card reveal"><div className="card-icon cyan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 13.5L2 13.5M5 13.5V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v5.5M5 13.5L7 21h10l2-7.5M9 8v3M15 8v3" /></svg></div><h3>Fluvial</h3><p>Hidrovia do Rio Madeira e Tietê-Paraná via parceria certificada. Para volume alto, baixa urgência e Norte/Nordeste.</p></div>
            <div className="card reveal"><div className="card-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg></div><h3>Aéreo</h3><p>Cargas críticas, alta urgência, alto valor. Parceria com transportadoras aéreas em GRU, GIG, CWB e BSB.</p></div>
            <div className="card reveal"><div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /></svg></div><h3>Cabotagem</h3><p>Cabotagem Santos-Manaus e Santos-Recife via parceiros para grandes volumes Sul-Norte/Nordeste. Custo competitivo.</p></div>
            <div className="card reveal"><div className="card-icon cyan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg></div><h3>Multimodal integrado</h3><p>Combinação rodo + fluvial + aéreo no mesmo documento. Otimização de custo vs. lead time por trecho.</p></div>
            <div className="card reveal"><div className="card-icon" style={{ background: 'rgba(201,169,97,.1)', color: 'var(--dourado)' }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg></div><h3>Transporte de alto valor</h3><p>Veículos blindados, batedores e janelas comunicadas com PRF. Para cargas premium e eletrônicos high-end.</p></div>
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Tipos de carga</div>
            <h2>Equipamento certo para cada exigência.</h2>
          </div>
          <div className="grid-3">
            <div className="card reveal"><div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" /></svg></div><h3>Seca / paletizada</h3><p>Frota padrão. Operações de bens duráveis, e-commerce, indústria leve.</p></div>
            <div className="card reveal"><div className="card-icon cyan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 12h20" /></svg></div><h3>Refrigerada 2-8°C</h3><p>52 veículos com câmara fria, monitoramento contínuo IoT, gerador autônomo em paradas.</p></div>
            <div className="card reveal"><div className="card-icon cyan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 8h18M3 16h18" /></svg></div><h3>Congelada -18°C</h3><p>Câmara duplo-evaporador, certificação SASSMAQ, sondas redundantes.</p></div>
            <div className="card reveal"><div className="card-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /></svg></div><h3>Carga perigosa (ADR)</h3><p>Classes 3, 6 e 8. Equipamento, sinalização e motoristas certificados. Apólice específica.</p></div>
            <div className="card reveal"><div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="8" cy="12" r="2" /><circle cx="16" cy="12" r="2" /></svg></div><h3>Granel sólido/líquido</h3><p>Bitrens e tanques específicos por categoria. Para indústria química, ração, fertilizante.</p></div>
            <div className="card reveal"><div className="card-icon" style={{ background: 'rgba(201,169,97,.1)', color: 'var(--dourado)' }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg></div><h3>Alto valor</h3><p>Veículos com lacre, escolta opcional, comunicação em tempo real com PRF.</p></div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Segurança e compliance</div>
            <h2>Operação que passa em auditoria e em vistoria.</h2>
          </div>
          <div className="grid-2">
            <div className="card reveal" style={{ padding: 32 }}>
              <h3 style={{ marginBottom: 14 }}>Gerenciamento de risco</h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 14, fontSize: 14, color: 'var(--cinza-claro)' }}>
                <li>✓ Plano de Gerenciamento de Risco (PGR) por rota</li>
                <li>✓ Comunicação em tempo real com seguradora</li>
                <li>✓ Validação de motorista por consulta automatizada</li>
                <li>✓ Análise pré-rota com PRF (rodovias críticas)</li>
                <li>✓ Pontos de parada certificados (postos cadastrados)</li>
                <li>✓ Botão de pânico e bloqueio remoto em alta visada</li>
              </ul>
            </div>
            <div className="card reveal" style={{ padding: 32 }}>
              <h3 style={{ marginBottom: 14 }}>Certificações ativas</h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 14, fontSize: 14, color: 'var(--cinza-claro)' }}>
                <li>✓ <strong style={{ color: 'var(--branco)' }}>SASSMAQ</strong> Sistema de Avaliação de Saúde, Segurança, Meio Ambiente e Qualidade</li>
                <li>✓ <strong style={{ color: 'var(--branco)' }}>OEA</strong> Operador Econômico Autorizado (RFB)</li>
                <li>✓ <strong style={{ color: 'var(--branco)' }}>ISO 9001</strong> Gestão da qualidade</li>
                <li>✓ <strong style={{ color: 'var(--branco)' }}>ISO 14001</strong> Gestão ambiental</li>
                <li>✓ <strong style={{ color: 'var(--branco)' }}>ISO 45001</strong> Saúde e segurança ocupacional</li>
                <li>✓ <strong style={{ color: 'var(--branco)' }}>GDP</strong> Boas Práticas de Distribuição (farma)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="page-cta reveal">
            <div>
              <h3>Precisa cotar um frete agora?</h3>
              <p>Cotação online em 2 minutos com simulação de modal, prazo e custo total. Para envios pontuais e contratos recorrentes.</p>
            </div>
            <Link href="/contato" className="btn btn-primary btn-lg">Solicitar cotação <span className="btn-arrow">→</span></Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
