import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Serviços Navor',
  description:
    'Serviços logísticos completos da Navor: centro logístico, armazenagem, distribuição, transporte, fulfillment e operações inteligentes.',
};

export default function Page() {
  return (
    <>
      <Header active="servicos" />

      <section className="page-hero hero-servicos">
        <div className="grid-bg"></div>
        <div className="container">
          <div className="page-hero-inner">
            <div className="breadcrumbs"><Link href="/">início</Link><span>/</span><span>serviços</span></div>
            <div className="eyebrow">Serviços logísticos</div>
            <h1>Operação <span className="text-grad">end-to-end</span> sob uma única infraestrutura.</h1>
            <p className="lead">Da recepção da carga ao destinatário final toda etapa da cadeia logística operada por times Navor, plataforma Navor e SLA Navor. Sem terceirizações invisíveis, sem caixa-preta operacional.</p>
            <div className="page-hero-ctas">
              <Link href="/contato" className="btn btn-primary">Solicitar proposta <span className="btn-arrow">→</span></Link>
              <a href="#servicos-grid" className="btn btn-ghost">Ver todos os serviços</a>
            </div>
          </div>
        </div>
      </section>

      <section id="servicos-grid">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Portfólio completo</div>
            <h2>Cinco serviços, uma única operação integrada.</h2>
            <p>Você pode contratar serviços isolados ou a operação completa. Em ambos os casos, mesma plataforma, mesma SLA, mesmo time.</p>
          </div>

          <div className="services-grid">
            <Link href="/centro-logistico" className="service-card reveal">
              <div className="service-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="8" width="18" height="13" rx="1" /><path d="M3 8l9-5 9 5" /><path d="M9 14h6" /></svg></div>
              <h3>Centro logístico</h3>
              <p>12 hubs estratégicos com automação WMS, mezaninos, sorters e zonas térmicas para SKUs complexos.</p>
              <span className="service-link">Conhecer hubs <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" /></svg></span>
            </Link>
            <Link href="/armazenagem" className="service-card reveal">
              <div className="service-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg></div>
              <h3>Armazenagem</h3>
              <p>Picking por luz e voz, AGVs em hubs flagship, inventário cíclico com acurácia ≥ 99,7%.</p>
              <span className="service-link">Ver capacidades <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" /></svg></span>
            </Link>
            <Link href="/distribuicao" className="service-card reveal">
              <div className="service-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="6" cy="18" r="2" /><circle cx="18" cy="18" r="2" /><path d="M2 18V8a1 1 0 0 1 1-1h11v11M14 9h4l4 4v5h-2" /></svg></div>
              <h3>Distribuição & last mile</h3>
              <p>Cobertura nacional, ETA dinâmico em 15s, frota dedicada com telemetria de bordo.</p>
              <span className="service-link">Ver malha <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" /></svg></span>
            </Link>
            <Link href="/transporte" className="service-card reveal">
              <div className="service-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h18M3 6h18M3 18h18" /></svg></div>
              <h3>Transporte</h3>
              <p>Rodoviário, fluvial e aéreo via parceria certificada. Refrigerado, controlado e granel.</p>
              <span className="service-link">Ver modais <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" /></svg></span>
            </Link>
            <Link href="/fulfillment" className="service-card reveal">
              <div className="service-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" /></svg></div>
              <h3>Fulfillment B2B & D2C</h3>
              <p>White-label, embalagem com identidade do cliente, integração nativa com 28 plataformas.</p>
              <span className="service-link">Ver integrações <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" /></svg></span>
            </Link>
            <Link href="/tecnologia" className="service-card reveal">
              <div className="service-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 9h6v6H9z" /></svg></div>
              <h3>Gestão & consultoria</h3>
              <p>Desenho de malha, S&OP, simulação de cenários, reporting executivo mensal com 8 KPIs.</p>
              <span className="service-link">Ver consultoria <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" /></svg></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Verticais atendidas</div>
            <h2>5 indústrias onde somos especialistas.</h2>
            <p>Cada vertical tem squad dedicada, certificação específica e cases públicos comprovados.</p>
          </div>

          <div className="grid-3">
            <div className="card reveal"><div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" /><path d="M3 11h18l-1.4 8.4a2 2 0 0 1-2 1.6H6.4a2 2 0 0 1-2-1.6L3 11z" /></svg></div><h3>Farmacêutico</h3><p>Certificação GDP. Câmaras frias 2–8°C, rastreabilidade serial por lote, compliance ANVISA. 14 distribuidoras hospitalares atendidas.</p></div>
            <div className="card reveal"><div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 22h20M3 22V8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14M7 22V11h10v11M11 14h2" /></svg></div><h3>Indústria pesada</h3><p>Autopeças, química, eletrônicos. Cross-docking, transferência interestadual, gestão multi-CD.</p></div>
            <div className="card reveal"><div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H8l-4 4V5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2z" /></svg></div><h3>E-commerce</h3><p>Fulfillment B2B e D2C, last mile com janela de 2h, integração nativa com VTEX, Shopify e Magento.</p></div>
            <div className="card reveal"><div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 7h18l-2 13H5L3 7zM3 7l3-4h12l3 4" /></svg></div><h3>Alimentos & bebidas</h3><p>Cadeia fria controlada, controle de validade e FIFO automático, transporte refrigerado.</p></div>
            <div className="card reveal"><div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><rect x="9" y="2" width="6" height="4" rx="1" /></svg></div><h3>Fashion & D2C premium</h3><p>White-label, embalagem com identidade do cliente, logística reversa simplificada.</p></div>
            <div className="card reveal"><div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 2" /></svg></div><h3>Importadores</h3><p>Armazém alfandegado, desembaraço aduaneiro, distribuição porta-a-porta a partir do porto.</p></div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Como começamos juntos</div>
            <h2>Onboarding estruturado em 4 etapas.</h2>
            <p>Do RFP à operação plena em até 60 dias, com squad presencial e SLA contratual desde o dia 1.</p>
          </div>

          <div className="process-steps">
            <div className="process-step reveal">
              <h4>Diagnóstico</h4>
              <p>Workshop de 2 dias com sua equipe, mapeamento de malha atual, identificação de gargalos e simulação de cenários.</p>
            </div>
            <div className="process-step reveal">
              <h4>Desenho</h4>
              <p>Proposta de malha, escolha de hubs, modelagem de SLA contratual, plano de integração técnica.</p>
            </div>
            <div className="process-step reveal">
              <h4>Integração</h4>
              <p>Squad técnica conecta seu ERP/e-commerce à plataforma Navor OS. Testes em sandbox e go-live progressivo.</p>
            </div>
            <div className="process-step reveal">
              <h4>Operação</h4>
              <p>Ramp-up controlado, hyper-care de 30 dias, transição para CSM dedicado e reporting executivo mensal.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="dark">
        <div className="container">
          <div className="section-head center reveal">
            <div className="eyebrow">Comparativo</div>
            <h2>Por que Navor e não um 3PL tradicional?</h2>
          </div>

          <div className="reveal" style={{ overflowX: 'auto' }}>
            <table className="comparison">
              <thead>
                <tr>
                  <th></th>
                  <th>3PL tradicional</th>
                  <th className="navor-col">Navor</th>
                  <th>Integrador global</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Plataforma própria com API</td><td><span className="x">✕</span></td><td className="navor-col"><span className="check">✓</span></td><td><span className="check">✓</span></td></tr>
                <tr><td>SLA contratual com bonificação</td><td><span className="x">✕</span></td><td className="navor-col"><span className="check">✓</span></td><td><span className="x">✕</span></td></tr>
                <tr><td>Squad dedicada por vertical</td><td><span className="x">✕</span></td><td className="navor-col"><span className="check">✓</span></td><td><span className="x">✕</span></td></tr>
                <tr><td>Tempo médio de onboarding</td><td>120-180 dias</td><td className="navor-col">60 dias</td><td>180+ dias</td></tr>
                <tr><td>Tracking white-label</td><td><span className="x">✕</span></td><td className="navor-col"><span className="check">✓</span></td><td><span className="check">✓</span></td></tr>
                <tr><td>Reporting executivo mensal</td><td>Sob demanda</td><td className="navor-col">8 KPIs contratuais</td><td>Sob demanda</td></tr>
                <tr><td>Preço relativo</td><td>Padrão</td><td className="navor-col">+10-20%</td><td>+40-60%</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="page-cta reveal">
            <div>
              <h3>Quer entender qual combinação de serviços faz sentido para sua operação?</h3>
              <p>Nossa squad comercial pode simular o impacto Navor com base no seu volume atual e malha.</p>
            </div>
            <Link href="/contato" className="btn btn-primary btn-lg">Solicitar simulação <span className="btn-arrow">→</span></Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
