import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { buildPageMetadata } from '@/shared/seo/metadata';

export const metadata = buildPageMetadata({
  title: 'Empresa',
  description:
    'A Navor é o operador logístico tecnológico premium do Brasil. Conheça nossa história, liderança, cultura e compromisso ESG.',
  path: '/empresa',
});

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
              <p style={{ fontSize: 16, color: 'var(--cinza-med)' }}>Cada pedido que processamos sustenta a reputação de quem confia em nós. Projetamos cada hub, cada rota e cada linha de código com a obsessão de quem sabe que logística falhada custa o cliente do nosso cliente.</p>
            </div>
            <div className="reveal">
              <div className="stat-strip">
                <div><div className="stat-strip-num">12</div><div className="stat-strip-label">Hubs operacionais</div></div>
                <div><div className="stat-strip-num">340<span className="unit">k</span></div><div className="stat-strip-label">m² armazenagem</div></div>
                <div><div className="stat-strip-num">99,2<span className="unit">%</span></div><div className="stat-strip-label">OTIF médio</div></div>
                <div><div className="stat-strip-num">2.400<span className="unit">+</span></div><div className="stat-strip-label">Colaboradores</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="alt" id="historia">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Nossa história</div>
            <h2>De 2019 a hoje: cinco anos construindo a operação logística mais tecnológica do Brasil.</h2>
            <p>Da fundação em Cajamar à cobertura nacional com plataforma proprietária — quatro marcos que definem a trajetória.</p>
          </div>

          <ol className="milestones reveal">
            <li>
              <div className="milestone-year">2019</div>
              <div className="milestone-content">
                <div className="milestone-title">Fundação em Cajamar</div>
                <div className="milestone-text">12.000 m² e três fundadores ex-Loggi, McKinsey e indústria de bens de consumo.</div>
              </div>
            </li>
            <li>
              <div className="milestone-year">2021</div>
              <div className="milestone-content">
                <div className="milestone-title">Série A · expansão Sudeste</div>
                <div className="milestone-text">R$ 80M aportados. Hubs RJ, BH e Campinas. Automação de Cajamar.</div>
              </div>
            </li>
            <li>
              <div className="milestone-year">2023</div>
              <div className="milestone-content">
                <div className="milestone-title">Vertical farma · R$ 280M</div>
                <div className="milestone-text">Certificação GDP. OTIF 99,8% em distribuição hospitalar para 14 clientes.</div>
              </div>
            </li>
            <li>
              <div className="milestone-year">2026</div>
              <div className="milestone-content">
                <div className="milestone-title">12 hubs ativos · API pública</div>
                <div className="milestone-text">4 centros de fulfillment automatizados, 820 veículos, estudos Mercosul.</div>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section id="lideranca">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Liderança</div>
            <h2>O time que opera por trás da operação.</h2>
            <p>Executivos com passagem por Loggi, DHL, McKinsey, Stone, Salesforce e indústrias de capital aberto.</p>
          </div>

          <div className="grid-3">
            <div className="leader-card reveal">
              <div className="leader-avatar">RM</div>
              <h4>Rafael Monteiro</h4>
              <div className="leader-role">CO-FOUNDER & CEO</div>
              <p>15 anos em supply chain. Ex-Diretor de Operações da Loggi, MBA Insead. Lidera estratégia comercial e grandes contas.</p>
            </div>
            <div className="leader-card reveal">
              <div className="leader-avatar">CB</div>
              <h4>Camila Bernardes</h4>
              <div className="leader-role">CO-FOUNDER & CTO</div>
              <p>Engenheira ex-Stone e ex-Nubank. Arquiteta do Navor OS, responsável pela plataforma, dados e segurança.</p>
            </div>
            <div className="leader-card reveal">
              <div className="leader-avatar">LF</div>
              <h4>Luiz Fonseca</h4>
              <div className="leader-role">CO-FOUNDER & COO</div>
              <p>20 anos em manufatura e logística pesada. Master Black Belt Lean Six Sigma. Operacionaliza hubs, frota e malha.</p>
            </div>
          </div>

          <div className="exec-row reveal">
            <h4>Time executivo</h4>
            <ul>
              <li><strong>Ana Tavares</strong> · CFO — Ex-EY e ex-Magalu. Conduziu rodadas Série A e B.</li>
              <li><strong>Diego Ribeiro</strong> · Chief Revenue Officer — Ex-Salesforce e ex-TOTVS. Lidera squads comerciais verticalizadas.</li>
              <li><strong>Mariana Souza</strong> · Chief People Officer — Ex-McKinsey People Practice. Responsável pela Navor Academy.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="dark">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Cultura & valores</div>
            <h2>Cinco princípios que regem cada decisão.</h2>
          </div>
          <ol className="principles reveal">
            <li>
              <div className="principle-num">01</div>
              <div className="principle-body">
                <h4>Precisão obsessiva</h4>
                <p>Cada SKU, cada KM, cada minuto é rastreado. Excelência operacional nasce do detalhe não do esforço.</p>
              </div>
            </li>
            <li>
              <div className="principle-num">02</div>
              <div className="principle-body">
                <h4>Inteligência operacional</h4>
                <p>Decisões guiadas por dados. Toda hipótese vira métrica antes de virar prática.</p>
              </div>
            </li>
            <li>
              <div className="principle-num">03</div>
              <div className="principle-body">
                <h4>Confiança estrutural</h4>
                <p>Escala, robustez e governança. Empresas críticas se apoiam na nossa infraestrutura.</p>
              </div>
            </li>
            <li>
              <div className="principle-num">04</div>
              <div className="principle-body">
                <h4>Transparência radical</h4>
                <p>O cliente vê o que nós vemos, em tempo real. Erros são assumidos publicamente, com plano e prazo.</p>
              </div>
            </li>
            <li>
              <div className="principle-num">05</div>
              <div className="principle-body">
                <h4>Pessoas movem operação</h4>
                <p>Tecnologia é poderosa, mas é o time que opera. Investimos em formação, segurança e cultura.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section id="esg">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">ESG & Sustentabilidade</div>
            <h2>Operação responsável, com indicadores públicos.</h2>
            <p>Não falamos de propósito — publicamos o relatório anual com dados auditados.</p>
          </div>

          <div className="grid-3">
            <div className="card reveal" style={{ textAlign: 'left' }}>
              <span className="pill green">AMBIENTAL</span>
              <h3 style={{ marginTop: 18 }}>Frota verde + Navor Loop</h3>
              <ul className="card-bullets">
                <li>8% da frota já é híbrida ou elétrica · meta 50% até 2030</li>
                <li>Rotas otimizadas reduzem 18% das emissões vs. baseline do setor</li>
                <li>Programa "Navor Loop" reaproveita 92% dos pallets</li>
              </ul>
            </div>
            <div className="card reveal" style={{ textAlign: 'left' }}>
              <span className="pill orange">SOCIAL</span>
              <h3 style={{ marginTop: 18 }}>Pessoas & diversidade</h3>
              <ul className="card-bullets">
                <li>Navor Academy: 1.200 colaboradores formados · 78% promoção interna</li>
                <li>"Volante Igual": 14% motoristas mulheres (média do setor: 1,8%)</li>
                <li>Meta de 30% de motoristas mulheres até 2028</li>
              </ul>
            </div>
            <div className="card reveal" style={{ textAlign: 'left' }}>
              <span className="pill">GOVERNANÇA</span>
              <h3 style={{ marginTop: 18 }}>Conselho & compliance</h3>
              <ul className="card-bullets">
                <li>4 conselheiros independentes · 3 comitês permanentes</li>
                <li>Compliance LGPD certificada</li>
                <li>ISO 9001, ISO 27001, GDP, SASSMAQ, OEA</li>
              </ul>
            </div>
          </div>

          <div className="esg-cta">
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
              <div className="stat-strip">
                <div><div className="stat-strip-num">2.400<span className="unit">+</span></div><div className="stat-strip-label">Colaboradores</div></div>
                <div><div className="stat-strip-num">78<span className="unit">%</span></div><div className="stat-strip-label">Promoção interna</div></div>
                <div><div className="stat-strip-num">4,7</div><div className="stat-strip-label">Glassdoor</div></div>
                <div><div className="stat-strip-num">52</div><div className="stat-strip-label">Vagas abertas</div></div>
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
