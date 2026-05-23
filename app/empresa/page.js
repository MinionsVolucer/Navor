import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Empresa Navor',
  description:
    'A Navor é o operador logístico tecnológico premium do Brasil. Conheça nossa história, liderança, cultura e compromisso ESG.',
};

export default function Page() {
  return (
    <>
      <Header active="empresa" />

      <section className="page-hero hero-empresa">
        <div className="grid-bg"></div>
        <div className="container">
          <div className="page-hero-inner">
            <div className="breadcrumbs"><Link href="/">início</Link><span>/</span><span>empresa</span></div>
            <div className="eyebrow">Sobre a Navor</div>
            <h1>Construímos a <span className="text-grad">espinha dorsal logística</span> de empresas que não podem falhar.</h1>
            <p className="lead">Operamos centros logísticos, frotas e tecnologia proprietária com uma obsessão: transformar movimentação física em dado previsível. Somos o operador logístico para quem trata logística como vantagem competitiva.</p>
            <div className="page-hero-ctas">
              <Link href="/contato" className="btn btn-primary">Falar com diretoria <span className="btn-arrow">→</span></Link>
              <a href="#lideranca" className="btn btn-ghost">Conhecer liderança</a>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="split right-narrow">
            <div className="reveal">
              <div className="eyebrow">Nossa missão</div>
              <h2 style={{ fontSize: 'clamp(32px,4vw,44px)', marginBottom: 24 }}>Move-se o que importa.</h2>
              <p style={{ fontSize: 17, color: 'var(--cinza-claro)', marginBottom: 18 }}>Não somos transporte. Somos <strong style={{ color: 'var(--branco)' }}>infraestrutura</strong>. Não somos depósito. Somos <strong style={{ color: 'var(--branco)' }}>inteligência em estoque</strong>. Não entregamos pacotes. Entregamos <strong style={{ color: 'var(--branco)' }}>previsibilidade</strong>.</p>
              <p style={{ fontSize: 16, color: 'var(--cinza-med)' }}>Cada pedido que processamos sustenta a reputação de quem confia em nós. Por isso, projetamos cada hub, cada rota e cada linha de código com a obsessão de quem sabe que logística falhada custa mais que dinheiro custa o cliente do nosso cliente.</p>
            </div>
            <div className="reveal">
              <div className="grid-2" style={{ gap: 16 }}>
                <div className="stat-box"><div className="stat-num">2019</div><div className="stat-label">Ano de fundação</div></div>
                <div className="stat-box"><div className="stat-num">12</div><div className="stat-label">Hubs operacionais</div></div>
                <div className="stat-box"><div className="stat-num">340<span className="unit">k</span></div><div className="stat-label">m² de armazenagem</div></div>
                <div className="stat-box"><div className="stat-num">820<span className="unit">+</span></div><div className="stat-label">Veículos na frota</div></div>
                <div className="stat-box"><div className="stat-num">2.400<span className="unit">+</span></div><div className="stat-label">Colaboradores</div></div>
                <div className="stat-box"><div className="stat-num">99,2<span className="unit">%</span></div><div className="stat-label">OTIF médio</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="alt" id="historia">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Nossa história</div>
            <h2>Cinco anos construindo a operação logística mais tecnológica do Brasil.</h2>
          </div>

          <div className="timeline">
            <div className="timeline-item reveal">
              <div className="timeline-year">2019</div>
              <h4>Fundação em Cajamar/SP</h4>
              <p>A Navor nasce com um galpão de 12.000 m² e a tese clara: tratar logística como produto operacional, não como custo terceirizado. Os três fundadores vêm de Loggi, McKinsey e uma indústria de bens de consumo.</p>
            </div>
            <div className="timeline-item reveal">
              <div className="timeline-year">2020</div>
              <h4>Lançamento do Navor OS v1</h4>
              <p>Primeira versão da plataforma própria entra em produção. WMS e TMS unificados. Os primeiros 14 clientes B2B passam a operar com tracking em tempo real.</p>
            </div>
            <div className="timeline-item reveal">
              <div className="timeline-year">2021</div>
              <h4>Expansão regional Sudeste</h4>
              <p>Abertura dos hubs de Rio de Janeiro, Belo Horizonte e Campinas. Aporte Série A de R$ 80M lidera expansão de frota e automação de Cajamar.</p>
            </div>
            <div className="timeline-item reveal">
              <div className="timeline-year">2022</div>
              <h4>Cobertura nacional ativada</h4>
              <p>9 hubs operacionais, primeiro centro de fulfillment automatizado com AGVs em Cajamar e atendimento a todas as 27 UFs via Navor Ready (rede de parceiros certificados).</p>
            </div>
            <div className="timeline-item reveal">
              <div className="timeline-year">2023</div>
              <h4>Vertical farmacêutica</h4>
              <p>Certificação GDP. Squad farma é lançada e em 18 meses atinge OTIF 99,8% para 14 distribuidoras hospitalares. Receita ultrapassa R$ 280M.</p>
            </div>
            <div className="timeline-item reveal">
              <div className="timeline-year">2024</div>
              <h4>Navor OS v3 e API pública</h4>
              <p>Plataforma é reescrita com arquitetura event-driven. APIs públicas, SDKs Node.js e Python, integrações nativas com SAP, VTEX, Shopify e ERPs nacionais.</p>
            </div>
            <div className="timeline-item reveal">
              <div className="timeline-year">2025</div>
              <h4>Frota verde e ESG</h4>
              <p>8% da frota convertida em híbrida/elétrica. Primeiro relatório ESG anual público. Meta divulgada: 50% de frota verde até 2030.</p>
            </div>
            <div className="timeline-item reveal">
              <div className="timeline-year">2026</div>
              <h4>Hoje · 12 hubs e expansão internacional</h4>
              <p>12 hubs ativos, 4 centros de fulfillment automatizados, 820 veículos. Estudos iniciados para expansão Mercosul (Argentina, Uruguai, Paraguai).</p>
            </div>
          </div>
        </div>
      </section>

      <section id="lideranca">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Liderança</div>
            <h2>O time que opera por trás da operação.</h2>
            <p>Executivos com passagem por Loggi, DHL, McKinsey, Stone e indústrias de capital aberto.</p>
          </div>

          <div className="grid-3">
            <div className="leader-card reveal">
              <div className="leader-avatar">RM</div>
              <h4>Rafael Monteiro</h4>
              <div className="leader-role">CO-FOUNDER & CEO</div>
              <p>15 anos em supply chain. Ex-Diretor de Operações da Loggi, MBA Insead. Lidera a estratégia comercial e relacionamento com grandes contas.</p>
            </div>
            <div className="leader-card reveal">
              <div className="leader-avatar">CB</div>
              <h4>Camila Bernardes</h4>
              <div className="leader-role">CO-FOUNDER & CTO</div>
              <p>Engenheira de software, ex-Stone e ex-Nubank. Arquiteta do Navor OS, responsável pela plataforma, dados e segurança.</p>
            </div>
            <div className="leader-card reveal">
              <div className="leader-avatar">LF</div>
              <h4>Luiz Fonseca</h4>
              <div className="leader-role">CO-FOUNDER & COO</div>
              <p>20 anos em manufatura e logística pesada. Ex-Diretor industrial. Operacionaliza hubs, frota e malha. Master Black Belt Lean Six Sigma.</p>
            </div>
            <div className="leader-card reveal">
              <div className="leader-avatar">AT</div>
              <h4>Ana Tavares</h4>
              <div className="leader-role">CFO</div>
              <p>Ex-EY e ex-Magalu. Lidera finanças, jurídico, compliance e relações com investidores. Conduziu rodadas Série A e B.</p>
            </div>
            <div className="leader-card reveal">
              <div className="leader-avatar">DR</div>
              <h4>Diego Ribeiro</h4>
              <div className="leader-role">CHIEF REVENUE OFFICER</div>
              <p>Vendas enterprise B2B. Ex-Salesforce e ex-TOTVS. Lidera squads comerciais verticalizadas por indústria.</p>
            </div>
            <div className="leader-card reveal">
              <div className="leader-avatar">MS</div>
              <h4>Mariana Souza</h4>
              <div className="leader-role">CHIEF PEOPLE OFFICER</div>
              <p>Ex-McKinsey People Practice. Responsável por cultura, talentos e Navor Academy formando o time que opera os hubs.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="dark">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Cultura & valores</div>
            <h2>Cinco princípios que regem cada decisão.</h2>
          </div>
          <div className="grid-3">
            <div className="card reveal"><div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg></div><h3>Precisão obsessiva</h3><p>Cada SKU, cada KM, cada minuto é rastreado. Acreditamos que excelência operacional nasce do detalhe não do esforço.</p></div>
            <div className="card reveal"><div className="card-icon cyan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 3v18h18" /><path d="M7 14l4-4 4 4 5-5" /></svg></div><h3>Inteligência operacional</h3><p>Decisões são guiadas por dados, não por intuição. Toda hipótese vira métrica antes de virar prática.</p></div>
            <div className="card reveal"><div className="card-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L4 7v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V7l-8-5z" /></svg></div><h3>Confiança estrutural</h3><p>Escala, robustez e governança. Empresas críticas se apoiam na nossa infraestrutura e nós levamos isso a sério.</p></div>
            <div className="card reveal"><div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg></div><h3>Velocidade com método</h3><p>Agilidade é resultado de processo, não de pressa. Otimizamos primeiro, aceleramos depois.</p></div>
            <div className="card reveal"><div className="card-icon cyan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3" /><path d="M12 1v6m0 10v6M4.22 4.22l4.24 4.24m7.07 7.07l4.24 4.24M1 12h6m10 0h6M4.22 19.78l4.24-4.24m7.07-7.07l4.24-4.24" /></svg></div><h3>Transparência radical</h3><p>O cliente vê o que nós vemos, em tempo real. Erros são assumidos publicamente, com plano e prazo.</p></div>
            <div className="card reveal"><div className="card-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="8.5" cy="7" r="4" /><path d="M20 8v6m3-3h-6" /></svg></div><h3>Pessoas movem operação</h3><p>Tecnologia é poderosa, mas é o time que opera a tecnologia. Investimos em formação, segurança e cultura.</p></div>
          </div>
        </div>
      </section>

      <section id="esg">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">ESG & Sustentabilidade</div>
            <h2>Operação responsável, com indicadores públicos.</h2>
            <p>Não falamos de propósito publicamos o relatório anual com dados auditados.</p>
          </div>

          <div className="grid-3">
            <div className="card reveal" style={{ textAlign: 'left' }}>
              <span className="pill green">AMBIENTAL</span>
              <h3 style={{ marginTop: 18 }}>Frota verde 2030</h3>
              <p>8% da frota já é híbrida ou elétrica. Meta: 50% até 2030. Rotas otimizadas reduzem 18% das emissões vs. baseline do setor.</p>
            </div>
            <div className="card reveal" style={{ textAlign: 'left' }}>
              <span className="pill green">AMBIENTAL</span>
              <h3 style={{ marginTop: 18 }}>Embalagem retornável</h3>
              <p>Em 4 verticais, 100% da embalagem é retornável ou reciclável. Programa "Navor Loop" reaproveita 92% dos pallets.</p>
            </div>
            <div className="card reveal" style={{ textAlign: 'left' }}>
              <span className="pill orange">SOCIAL</span>
              <h3 style={{ marginTop: 18 }}>Navor Academy</h3>
              <p>Formação técnica gratuita em logística, com certificação. 1.200 colaboradores formados desde 2022, 78% promovidos internamente.</p>
            </div>
            <div className="card reveal" style={{ textAlign: 'left' }}>
              <span className="pill orange">SOCIAL</span>
              <h3 style={{ marginTop: 18 }}>Diversidade na frota</h3>
              <p>Programa "Volante Igual": 14% de motoristas mulheres (média setor: 1,8%). Meta de 30% até 2028.</p>
            </div>
            <div className="card reveal" style={{ textAlign: 'left' }}>
              <span className="pill">GOVERNANÇA</span>
              <h3 style={{ marginTop: 18 }}>Conselho independente</h3>
              <p>4 conselheiros independentes, 3 comitês permanentes (auditoria, ESG, pessoas). Compliance LGPD certificada.</p>
            </div>
            <div className="card reveal" style={{ textAlign: 'left' }}>
              <span className="pill">GOVERNANÇA</span>
              <h3 style={{ marginTop: 18 }}>Certificações ativas</h3>
              <p>ISO 9001 (qualidade), ISO 27001 (segurança da informação), GDP (boas práticas distribuição), SASSMAQ, OEA.</p>
            </div>
          </div>

          <div style={{ marginTop: 48, textAlign: 'center' }}>
            <a href="#" className="btn btn-ghost">Baixar relatório ESG 2025 <span className="btn-arrow">↓</span></a>
          </div>
        </div>
      </section>

      <section className="alt" id="carreiras">
        <div className="container">
          <div className="split left-narrow">
            <div className="reveal">
              <div className="eyebrow">Carreiras</div>
              <h2 style={{ fontSize: 'clamp(32px,4vw,44px)', marginBottom: 18 }}>Construa a logística do Brasil com a gente.</h2>
              <p style={{ fontSize: 17, color: 'var(--cinza-med)', maxWidth: 520 }}>Buscamos pessoas que enxergam logística como tecnologia, e tecnologia como infraestrutura crítica. Se você quer trabalhar onde cada decisão é defendida com dados, este é o lugar.</p>
              <a href="#" className="btn btn-primary" style={{ marginTop: 32 }}>Ver vagas abertas <span className="btn-arrow">→</span></a>
            </div>
            <div className="reveal">
              <div className="grid-2" style={{ gap: 14 }}>
                <div className="stat-box"><div className="stat-num">2.400<span className="unit">+</span></div><div className="stat-label">Colaboradores no Brasil</div></div>
                <div className="stat-box"><div className="stat-num">78<span className="unit">%</span></div><div className="stat-label">Promoção interna</div></div>
                <div className="stat-box"><div className="stat-num">4,7</div><div className="stat-label">Glassdoor</div></div>
                <div className="stat-box"><div className="stat-num">52</div><div className="stat-label">Vagas abertas</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="page-cta reveal">
            <div>
              <h3>Quer entender se a Navor é o parceiro logístico certo para você?</h3>
              <p>Marque uma conversa de 30 minutos com nosso time comercial. Sem compromisso apenas uma análise inicial da sua operação.</p>
            </div>
            <Link href="/contato" className="btn btn-primary btn-lg">Agendar conversa <span className="btn-arrow">→</span></Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
