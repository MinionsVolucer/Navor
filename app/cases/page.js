import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

import { buildPageMetadata } from '@/shared/seo/metadata';

export const metadata = buildPageMetadata({
  title: 'Cases',
  description: 'Cases de clientes Navor: e-commerce, indústria farma, D2C premium, indústria pesada. Métricas reais, resultados comprovados.',
  path: '/cases',
});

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

      <section>
        <div className="container">
          <div className="reveal" style={{ maxWidth: 920, margin: '0 auto' }}>
            <div className="stat-strip" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
              <div><div className="stat-strip-num">99,2<span className="unit">%</span></div><div className="stat-strip-label">OTIF médio (base toda)</div></div>
              <div><div className="stat-strip-num">38<span className="unit">min</span></div><div className="stat-strip-label">OCT médio (pedido→saída)</div></div>
              <div><div className="stat-strip-num">99,7<span className="unit">%</span></div><div className="stat-strip-label">Acurácia de inventário</div></div>
              <div><div className="stat-strip-num">76</div><div className="stat-strip-label">NPS empresarial</div></div>
              <div><div className="stat-strip-num">0,12<span className="unit">%</span></div><div className="stat-strip-label">Taxa de avaria</div></div>
              <div><div className="stat-strip-num">94<span className="unit">%</span></div><div className="stat-strip-label">Retenção anual</div></div>
              <div><div className="stat-strip-num">142</div><div className="stat-strip-label">Clientes ativos B2B</div></div>
              <div><div className="stat-strip-num">18<span className="unit">M</span></div><div className="stat-strip-label">Pedidos processados/ano</div></div>
            </div>
          </div>
        </div>
      </section>

      <section id="cases-grid" className="cases">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Cases por vertical</div>
            <h2>Seis operações em seis setores diferentes — mesmo padrão de execução.</h2>
            <p>Cada card é um cliente real, com métricas auditadas e permissão de publicação.</p>
          </div>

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
              <span className="case-tag">Cosmético D2C</span>
              <div className="case-metric">+340<span className="unit">%</span></div>
              <h3>Volume processado em 12 meses</h3>
              <p>Marca de cosméticos passou de 4.000 para 17.500 pedidos/mês sem mudar de provedor escala absorvida pela operação Navor.</p>
              <div className="case-footer"><span className="mono">VTEX integração</span> · <span className="mono">white-label</span></div>
            </article>
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Depoimentos</div>
            <h2>O que diretores de Supply Chain falam de nós.</h2>
            <p>Três falas recorrentes que ouvimos de quem opera com a Navor há mais de um ano.</p>
          </div>
          <div className="card reveal" style={{ textAlign: 'left', maxWidth: 920, margin: '0 auto' }}>
            <ul className="card-bullets">
              <li><strong style={{ color: 'var(--branco)' }}>Lucas Pavão · COO, Vektra Indústria</strong> — "Em 18 meses a Navor virou nossa operação logística inteira. Não consigo mais imaginar voltar para um 3PL tradicional o nível de transparência muda o jogo."</li>
              <li><strong style={{ color: 'var(--branco)' }}>Fernanda Resende · Head de Tecnologia, Norda</strong> — "A API deles é genuinamente boa. Integramos em 4 dias o que estimava em 6 semanas. Documentação clara, suporte técnico que entende do produto."</li>
              <li><strong style={{ color: 'var(--branco)' }}>Marcos Castro · CFO, Atlântida Farma</strong> — "O reporting executivo mensal é o melhor que vi. Cheguei pra reunião com o board sabendo exatamente o que dizer sem montar slide do zero."</li>
            </ul>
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
