import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

import { buildPageMetadata } from '@/shared/seo/metadata';

export const metadata = buildPageMetadata({
  title: 'Serviços',
  description:
    'Serviços logísticos completos da Navor: centro logístico, armazenagem, distribuição, transporte, fulfillment e operações inteligentes.',
  path: '/servicos',
});

const SERVICES = [
  {
    href: '/centro-logistico',
    flagship: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="8" width="18" height="13" rx="1" /><path d="M3 8l9-5 9 5" /><path d="M9 14h6" /></svg>
    ),
    name: 'Centro logístico',
    meta: '12 hubs estratégicos com WMS, mezaninos, sorters e zonas térmicas.',
  },
  {
    href: '/armazenagem',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>
    ),
    name: 'Armazenagem',
    meta: 'Picking por luz e voz, AGVs em hubs flagship, acurácia ≥ 99,7%.',
  },
  {
    href: '/distribuicao',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="6" cy="18" r="2" /><circle cx="18" cy="18" r="2" /><path d="M2 18V8a1 1 0 0 1 1-1h11v11M14 9h4l4 4v5h-2" /></svg>
    ),
    name: 'Distribuição & last mile',
    meta: 'Cobertura nacional, ETA dinâmico em 15s, frota dedicada com telemetria.',
  },
  {
    href: '/transporte',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h18M3 6h18M3 18h18" /></svg>
    ),
    name: 'Transporte multimodal',
    meta: 'Rodoviário próprio, fluvial e aéreo. Refrigerado, controlado e granel.',
  },
  {
    href: '/fulfillment',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" /></svg>
    ),
    name: 'Fulfillment B2B & D2C',
    meta: 'White-label, embalagem branded, integração nativa com 28 plataformas.',
  },
  {
    href: '/tecnologia',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 9h6v6H9z" /></svg>
    ),
    name: 'Gestão & consultoria',
    meta: 'Desenho de malha, S&OP, simulação de cenários, reporting de 8 KPIs.',
  },
];

export default function Page() {
  return (
    <>
      <Header active="servicos" />

      <section className="page-hero hero-servicos">
        <div className="grid-bg"></div>
        <div className="container">
          <div className="page-hero-inner">
            <div className="breadcrumbs"><Link href="/">início</Link><span>/</span><span>resumo</span></div>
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
            <h2>Seis serviços, uma única operação integrada.</h2>
            <p>Você pode contratar serviços isolados ou a operação completa. Em ambos os casos, mesma plataforma, mesma SLA, mesmo time.</p>
          </div>

          <div className="hub-table reveal">
            {SERVICES.map((s) => (
              <Link key={s.href} href={s.href} className={`hub-row${s.flagship ? ' flagship' : ''}`}>
                <div className="hub-uf" aria-hidden="true" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ width: 22, height: 22, display: 'inline-flex' }}>{s.icon}</span>
                </div>
                <div className="hub-info">
                  <div className="hub-info-name">{s.name}</div>
                  <div className="hub-info-meta">{s.meta}</div>
                </div>
                <div className="hub-status">Ver →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Verticais atendidas</div>
            <h2>Indústrias onde somos especialistas.</h2>
            <p>Cada vertical tem squad dedicada, certificação específica e cases públicos comprovados.</p>
          </div>

          <div className="card reveal" style={{ textAlign: 'left', maxWidth: 920, margin: '0 auto' }}>
            <ul className="card-bullets">
              <li><strong style={{ color: 'var(--branco)' }}>Farmacêutico & saúde</strong> — Certificação GDP e compliance ANVISA, câmaras frias 2–8°C com IoT, rastreabilidade serial por lote, 14 distribuidoras hospitalares atendidas.</li>
              <li><strong style={{ color: 'var(--branco)' }}>E-commerce & D2C premium</strong> — Fulfillment white-label, last mile com janela de 2h, integração nativa com VTEX, Shopify e Magento, embalagem branded e logística reversa.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Indústria, alimentos & importação</strong> — Autopeças, química e eletrônicos com cross-docking, cadeia fria com FIFO automático, armazém alfandegado, gestão multi-CD e transferência interestadual.</li>
            </ul>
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

          <ol className="milestones reveal">
            <li>
              <div className="milestone-year">01</div>
              <div className="milestone-content">
                <div className="milestone-title">Diagnóstico</div>
                <div className="milestone-text">Workshop de 2 dias com sua equipe, mapeamento de malha atual, identificação de gargalos e simulação de cenários.</div>
              </div>
            </li>
            <li>
              <div className="milestone-year">02</div>
              <div className="milestone-content">
                <div className="milestone-title">Desenho</div>
                <div className="milestone-text">Proposta de malha, escolha de hubs, modelagem de SLA contratual, plano de integração técnica.</div>
              </div>
            </li>
            <li>
              <div className="milestone-year">03</div>
              <div className="milestone-content">
                <div className="milestone-title">Integração</div>
                <div className="milestone-text">Squad técnica conecta seu ERP/e-commerce à plataforma Navor OS. Testes em sandbox e go-live progressivo.</div>
              </div>
            </li>
            <li>
              <div className="milestone-year">04</div>
              <div className="milestone-content">
                <div className="milestone-title">Operação</div>
                <div className="milestone-text">Ramp-up controlado, hyper-care de 30 dias, transição para CSM dedicado e reporting executivo mensal.</div>
              </div>
            </li>
          </ol>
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
