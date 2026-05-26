import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

import { buildPageMetadata } from '@/shared/seo/metadata';

export const metadata = buildPageMetadata({
  title: 'Transporte multimodal',
  description: 'Transporte rodoviário, fluvial e aéreo. Carga refrigerada, controlada e granel com SLA contratual robusto.',
  path: '/transporte',
});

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
          <div className="reveal" style={{ maxWidth: 920, margin: '0 auto' }}>
            <div className="stat-strip" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
              <div><div className="stat-strip-num">3</div><div className="stat-strip-label">Modais ativos</div></div>
              <div><div className="stat-strip-num">820<span className="unit">+</span></div><div className="stat-strip-label">Veículos próprios</div></div>
              <div><div className="stat-strip-num">12<span className="unit">M</span></div><div className="stat-strip-label">km rodados/ano</div></div>
              <div><div className="stat-strip-num">0,03<span className="unit">%</span></div><div className="stat-strip-label">Taxa de avaria</div></div>
            </div>
          </div>
        </div>
      </section>

      <section id="modais">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Modais disponíveis</div>
            <h2>Cada carga tem seu modal e seu fluxo Navor.</h2>
          </div>

          <ol className="principles reveal">
            <li>
              <div className="principle-num">01</div>
              <div className="principle-body">
                <h4>Rodoviário próprio · 90% da operação</h4>
                <p>Frota dedicada com 820+ veículos — cavalos mecânicos, trucks, VUC e vans elétricas. Cabotagem Santos–Manaus e Santos–Recife para grandes volumes. Multimodal integrado rodo + fluvial + aéreo no mesmo documento.</p>
              </div>
            </li>
            <li>
              <div className="principle-num">02</div>
              <div className="principle-body">
                <h4>Fluvial · Norte/Nordeste e alto volume</h4>
                <p>Hidrovia do Rio Madeira e Tietê-Paraná via parceria certificada. Otimização de custo vs. lead time por trecho, integração documental com modais complementares e roteirização sazonal conforme nível dos rios.</p>
              </div>
            </li>
            <li>
              <div className="principle-num">03</div>
              <div className="principle-body">
                <h4>Aéreo & alto valor · urgência crítica</h4>
                <p>Cargas críticas e high-value com parcerias em GRU, GIG, CWB e BSB. Veículos blindados e batedores para premium e eletrônicos, janelas comunicadas com PRF em rotas críticas e apólice específica para joalherias.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="alt">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Tipos de carga</div>
            <h2>Equipamento certo para cada exigência.</h2>
          </div>
          <div className="grid-2">
            <div className="card reveal" style={{ textAlign: 'left' }}>
              <div className="card-icon cyan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 12h20" /></svg></div>
              <h3>Seca, paletizada & cadeia fria</h3>
              <ul className="card-bullets">
                <li>Frota padrão para bens duráveis, e-commerce e indústria leve</li>
                <li>Bitrens e tanques para granel sólido/líquido em ração, química e fertilizantes</li>
                <li>52 veículos refrigerados 2–8°C e câmaras congeladas -18°C</li>
                <li>Monitoramento IoT contínuo, gerador autônomo em paradas, sondas redundantes</li>
                <li>Certificação SASSMAQ para cadeia controlada farma e alimentos</li>
              </ul>
            </div>
            <div className="card reveal" style={{ textAlign: 'left' }}>
              <div className="card-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /></svg></div>
              <h3>Controlada & alto valor</h3>
              <ul className="card-bullets">
                <li>Carga perigosa ADR classes 3, 6 e 8 com equipamento, sinalização e motoristas certificados</li>
                <li>Cargas premium com escolta, lacre serializado e veículos blindados</li>
                <li>Apólice específica por classe de risco</li>
                <li>Comunicação em tempo real com PRF para envios de alto valor</li>
                <li>Operações dedicadas para grandes embarcadores industriais</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Segurança e compliance</div>
            <h2>Operação que passa em auditoria e em vistoria.</h2>
          </div>
          <div className="card reveal" style={{ textAlign: 'left', maxWidth: 920, margin: '0 auto' }}>
            <ul className="card-bullets">
              <li><strong style={{ color: 'var(--branco)' }}>Gerenciamento de risco</strong> — Plano de Gerenciamento de Risco (PGR) por rota, comunicação em tempo real com seguradora, validação de motorista por consulta automatizada e análise pré-rota com PRF em rodovias críticas.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Pontos & dispositivos</strong> — Postos de parada cadastrados e certificados, botão de pânico e bloqueio remoto em alta visada.</li>
              <li><strong style={{ color: 'var(--branco)' }}>SASSMAQ</strong> · Saúde, Segurança, Meio Ambiente e Qualidade — cadeia controlada para química e farma.</li>
              <li><strong style={{ color: 'var(--branco)' }}>OEA</strong> · Operador Econômico Autorizado pela Receita Federal — desembaraço prioritário.</li>
              <li><strong style={{ color: 'var(--branco)' }}>ISO 9001 / 14001 / 45001</strong> · Gestão da qualidade, ambiental e saúde/segurança ocupacional.</li>
              <li><strong style={{ color: 'var(--branco)' }}>GDP</strong> · Boas Práticas de Distribuição para operação farmacêutica.</li>
            </ul>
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
