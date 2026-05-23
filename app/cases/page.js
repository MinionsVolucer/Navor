import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Cases Navor',
  description: 'Cases de clientes Navor: e-commerce, indústria farma, D2C premium, indústria pesada. Métricas reais, resultados comprovados.',
};

export default function Page() {
  return (
    <>
      <Header active="cases" />

      <section className="page-hero hero-cases">
        <div className="grid-bg"></div>
        <div className="container">
          <div className="page-hero-inner">
            <div className="breadcrumbs"><Link href="/">início</Link><span>/</span><span>cases</span></div>
            <div className="eyebrow">Cases & resultados</div>
            <h1>Histórias de operações <span className="text-grad">que viraram referência.</span></h1>
            <p className="lead">Não vendemos promessa. Mostramos os números. Cases auditados, com permissão dos clientes para publicação.</p>
            <div className="page-hero-ctas">
              <Link href="/contato" className="btn btn-primary">Quero virar um case <span className="btn-arrow">→</span></Link>
              <a href="#cases-grid" className="btn btn-ghost">Ver cases</a>
            </div>
          </div>
        </div>
      </section>

      <section id="cases-grid" className="cases">
        <div className="container">
          <div className="cases-grid">
            <article className="case-card reveal">
              <span className="case-tag">E-commerce</span>
              <div className="case-metric">-38<span className="unit">%</span></div>
              <h3>Lead time reduzido em peak season</h3>
              <p>Marketplace de eletrônicos com 1.2M pedidos/ano passou de 4,2 para 2,6 dias úteis SP–capital após migração para o hub Cajamar.</p>
              <div className="case-footer"><span className="mono">12.000 SKUs</span> · <span className="mono">9 meses</span></div>
            </article>

            <article className="case-card reveal">
              <span className="case-tag">Indústria farma</span>
              <div className="case-metric">99,8<span className="unit">%</span></div>
              <h3>OTIF em distribuição regulada</h3>
              <p>Operação GDP-certificada para 14 distribuidoras hospitalares, com câmara fria 2–8°C e rastreabilidade serial por lote.</p>
              <div className="case-footer"><span className="mono">820 entregas/mês</span> · <span className="mono">ANVISA</span></div>
            </article>

            <article className="case-card reveal">
              <span className="case-tag">D2C premium</span>
              <div className="case-metric">+62<span className="unit">pts</span></div>
              <h3>NPS de destinatário final</h3>
              <p>Marca D2C de bens de consumo elevou NPS de 24 para 86 após adoção do fulfillment white-label com embalagem proprietária.</p>
              <div className="case-footer"><span className="mono">38.000 pedidos/mês</span> · <span className="mono">14 estados</span></div>
            </article>

            <article className="case-card reveal">
              <span className="case-tag">Indústria pesada</span>
              <div className="case-metric">-22<span className="unit">%</span></div>
              <h3>Custo logístico total</h3>
              <p>Fabricante de autopeças centralizou 3 CDs regionais em malha hub-and-spoke Navor, reduzindo custo total sem perder SLA.</p>
              <div className="case-footer"><span className="mono">R$ 38M/ano</span> · <span className="mono">3 plantas</span></div>
            </article>

            <article className="case-card reveal">
              <span className="case-tag">Alimentos & bebidas</span>
              <div className="case-metric">-72<span className="unit">%</span></div>
              <h3>Perda por validade</h3>
              <p>Distribuidora de produtos refrigerados reduziu perda por vencimento via FIFO automático e visibilidade de estoque em tempo real.</p>
              <div className="case-footer"><span className="mono">4.200 SKUs</span> · <span className="mono">cadeia fria</span></div>
            </article>

            <article className="case-card reveal">
              <span className="case-tag">Marketplace</span>
              <div className="case-metric">2,1<span className="unit">x</span></div>
              <h3>Capacidade em Black Friday</h3>
              <p>Marketplace de moda dobrou capacidade operacional em peak season sem investimento em CAPEX próprio apenas Navor.</p>
              <div className="case-footer"><span className="mono">220k pedidos/dia</span> · <span className="mono">peak 11/2024</span></div>
            </article>

            <article className="case-card reveal">
              <span className="case-tag">Importador</span>
              <div className="case-metric">-46<span className="unit">%</span></div>
              <h3>Tempo médio porto-distribuição</h3>
              <p>Importador de eletrônicos integrou armazém alfandegado Itajaí + malha nacional Navor, eliminando 3 etapas de movimentação.</p>
              <div className="case-footer"><span className="mono">Santos/Itajaí</span> · <span className="mono">DUE digital</span></div>
            </article>

            <article className="case-card reveal">
              <span className="case-tag">Cosmético D2C</span>
              <div className="case-metric">+340<span className="unit">%</span></div>
              <h3>Volume processado em 12 meses</h3>
              <p>Marca de cosméticos passou de 4.000 para 17.500 pedidos/mês sem mudar de provedor escala absorvida pela operação Navor.</p>
              <div className="case-footer"><span className="mono">VTEX integração</span> · <span className="mono">white-label</span></div>
            </article>

            <article className="case-card reveal">
              <span className="case-tag">Fashion premium</span>
              <div className="case-metric">2,4<span className="unit">h</span></div>
              <h3>Janela média same-day SP</h3>
              <p>Marca de luxo passou a oferecer same-day delivery em SP capital com janela de 2-4h escolhida pelo cliente final.</p>
              <div className="case-footer"><span className="mono">cut-off 11h</span> · <span className="mono">premium UX</span></div>
            </article>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Métricas agregadas</div>
            <h2>O que entregamos para a base toda de clientes ativos.</h2>
            <p>Médias contratuais (não cherry-picked): performance consolidada dos últimos 12 meses, todos os clientes.</p>
          </div>
          <div className="grid-4">
            <div className="stat-box reveal"><div className="stat-num">99,2<span className="unit">%</span></div><div className="stat-label">OTIF médio (base toda)</div></div>
            <div className="stat-box reveal"><div className="stat-num">38<span className="unit">min</span></div><div className="stat-label">OCT médio (pedido→saída)</div></div>
            <div className="stat-box reveal"><div className="stat-num">99,7<span className="unit">%</span></div><div className="stat-label">Acurácia de inventário</div></div>
            <div className="stat-box reveal"><div className="stat-num">76</div><div className="stat-label">NPS empresarial</div></div>
            <div className="stat-box reveal"><div className="stat-num">0,12<span className="unit">%</span></div><div className="stat-label">Taxa de avaria</div></div>
            <div className="stat-box reveal"><div className="stat-num">94<span className="unit">%</span></div><div className="stat-label">Retenção anual</div></div>
            <div className="stat-box reveal"><div className="stat-num">142</div><div className="stat-label">Clientes ativos B2B</div></div>
            <div className="stat-box reveal"><div className="stat-num">18<span className="unit">M</span></div><div className="stat-label">Pedidos processados/ano</div></div>
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="container">
          <div className="section-head center reveal">
            <div className="eyebrow">Depoimentos</div>
            <h2>O que diretores de Supply Chain falam de nós.</h2>
          </div>
          <div className="grid-3">
            <div className="card reveal" style={{ padding: 32 }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="var(--laranja)" strokeWidth="2" style={{ width: 32, height: 32, marginBottom: 18 }}><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" /><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" /></svg>
              <p style={{ fontSize: 16, color: 'var(--cinza-claro)', marginBottom: 24, fontStyle: 'italic' }}>"Em 18 meses a Navor virou nossa operação logística inteira. Não consigo mais imaginar voltar para um 3PL tradicional o nível de transparência muda o jogo."</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div className="leader-avatar" style={{ width: 48, height: 48, fontSize: 16, margin: 0 }}>LP</div>
                <div><div style={{ fontWeight: 600, color: 'var(--branco)' }}>Lucas Pavão</div><div style={{ fontSize: 12, color: 'var(--cinza-med)' }}>COO · Vektra Indústria</div></div>
              </div>
            </div>

            <div className="card reveal" style={{ padding: 32 }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="var(--laranja)" strokeWidth="2" style={{ width: 32, height: 32, marginBottom: 18 }}><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" /><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" /></svg>
              <p style={{ fontSize: 16, color: 'var(--cinza-claro)', marginBottom: 24, fontStyle: 'italic' }}>"A API deles é genuinamente boa. Integramos em 4 dias o que estimava em 6 semanas. Documentação clara, suporte técnico que entende do produto."</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div className="leader-avatar" style={{ width: 48, height: 48, fontSize: 16, margin: 0 }}>FR</div>
                <div><div style={{ fontWeight: 600, color: 'var(--branco)' }}>Fernanda Resende</div><div style={{ fontSize: 12, color: 'var(--cinza-med)' }}>Head de Tecnologia · Norda</div></div>
              </div>
            </div>

            <div className="card reveal" style={{ padding: 32 }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="var(--laranja)" strokeWidth="2" style={{ width: 32, height: 32, marginBottom: 18 }}><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" /><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" /></svg>
              <p style={{ fontSize: 16, color: 'var(--cinza-claro)', marginBottom: 24, fontStyle: 'italic' }}>"O reporting executivo mensal é o melhor que vi. Cheguei pra reunião com o board sabendo exatamente o que dizer sem montar slide do zero."</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div className="leader-avatar" style={{ width: 48, height: 48, fontSize: 16, margin: 0 }}>MC</div>
                <div><div style={{ fontWeight: 600, color: 'var(--branco)' }}>Marcos Castro</div><div style={{ fontSize: 12, color: 'var(--cinza-med)' }}>CFO · Atlântida Farma</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="page-cta reveal">
            <div>
              <h3>Quer ser o próximo case?</h3>
              <p>Operações que aceitam virar case recebem condições especiais de pricing e CSM senior dedicado.</p>
            </div>
            <Link href="/contato" className="btn btn-primary btn-lg">Conversar com vendas <span className="btn-arrow">→</span></Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
