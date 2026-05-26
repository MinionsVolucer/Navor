import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

import { buildPageMetadata } from '@/shared/seo/metadata';

export const metadata = buildPageMetadata({
  title: 'Fulfillment B2B & D2C',
  description: 'Fulfillment Navor: operação white-label, embalagem com identidade do cliente, integração nativa com Shopify, VTEX e Magento.',
  path: '/fulfillment',
});

export default function Page() {
  return (
    <>
      <Header />

      <section className="page-hero hero-fulfillment">
        <div className="grid-bg"></div>
        <div className="container">
          <div className="page-hero-inner">
            <div className="breadcrumbs">
              <Link href="/">início</Link>
              <span>/</span>
              <Link href="/servicos">serviços</Link>
              <span>/</span>
              <span>fulfillment</span>
            </div>
            <div className="eyebrow">Fulfillment B2B & D2C</div>
            <h1>Seu <span className="text-grad">e-commerce</span> opera. Nós entregamos.</h1>
            <p className="lead">Plug & play em 7 dias com Shopify, VTEX, Magento, Tray, Bling e Tiny. Sua marca é vista do checkout ao unboxing — a Navor opera invisível, com SLA visível.</p>
            <div className="page-hero-ctas">
              <Link href="/contato" className="btn btn-primary">Conectar minha loja <span className="btn-arrow">→</span></Link>
              <a href="#integracoes" className="btn btn-ghost">Ver integrações</a>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="reveal" style={{ maxWidth: 920, margin: '0 auto' }}>
            <div className="stat-strip" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
              <div><div className="stat-strip-num">7<span className="unit">d</span></div><div className="stat-strip-label">Go-live médio</div></div>
              <div><div className="stat-strip-num">28</div><div className="stat-strip-label">Plataformas integradas</div></div>
              <div><div className="stat-strip-num">11<span className="unit">h</span></div><div className="stat-strip-label">Cut-off same-day SP</div></div>
              <div><div className="stat-strip-num">0,8<span className="unit">%</span></div><div className="stat-strip-label">Erro picking</div></div>
            </div>
          </div>
        </div>
      </section>

      <section id="integracoes">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Integrações nativas</div>
            <h2>Conecte sua loja. A operação começa hoje.</h2>
            <p>Aplicativos oficiais com instalação por OAuth. Sem desenvolvimento, sem middleware, sem fila técnica.</p>
          </div>

          <div className="integration-panel reveal">
            <div className="integration-group">
              <div className="integration-tier"><span className="pill green">CERTIFICADO</span> E-commerce</div>
              <div className="integration-tags">
                <span>Shopify</span><span>VTEX</span><span>Magento</span><span>Tray</span>
              </div>
            </div>
            <div className="integration-group">
              <div className="integration-tier"><span className="pill">ATIVO</span> Marketplaces & ERPs</div>
              <div className="integration-tags">
                <span>Nuvemshop</span><span>Bling</span><span>Tiny</span><span>Conta Azul</span><span>Mercado Livre</span>
              </div>
            </div>
            <div className="integration-group">
              <div className="integration-tier"><span className="pill orange">ENTERPRISE</span> ERPs corporativos</div>
              <div className="integration-tags">
                <span>SAP</span><span>Oracle</span><span>TOTVS</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Fluxo de fulfillment</div>
            <h2>Do pedido na loja ao unboxing — 6 etapas, zero atrito.</h2>
          </div>
          <ol className="milestones reveal" style={{ gridTemplateColumns: 'repeat(6, 1fr)' }}>
            <li>
              <div className="milestone-year">01</div>
              <div className="milestone-content">
                <div className="milestone-title">Pedido criado</div>
                <div className="milestone-text">Webhook no Navor OS em &lt; 2s após a venda.</div>
              </div>
            </li>
            <li>
              <div className="milestone-year">02</div>
              <div className="milestone-content">
                <div className="milestone-title">Validação & alocação</div>
                <div className="milestone-text">Antifraude, conferência de estoque, alocação ao hub mais próximo.</div>
              </div>
            </li>
            <li>
              <div className="milestone-year">03</div>
              <div className="milestone-content">
                <div className="milestone-title">Picking</div>
                <div className="milestone-text">Em até 4h em horário comercial. Por voz ou luz, conferência por código.</div>
              </div>
            </li>
            <li>
              <div className="milestone-year">04</div>
              <div className="milestone-content">
                <div className="milestone-title">Embalagem branded</div>
                <div className="milestone-text">Sua identidade — caixa, brindes, papel de seda, manual configuráveis.</div>
              </div>
            </li>
            <li>
              <div className="milestone-year">05</div>
              <div className="milestone-content">
                <div className="milestone-title">Expedição multimodal</div>
                <div className="milestone-text">Modal escolhido por algoritmo, lacre e foto de saída.</div>
              </div>
            </li>
            <li>
              <div className="milestone-year">06</div>
              <div className="milestone-content">
                <div className="milestone-title">Entrega + reverso</div>
                <div className="milestone-text">Foto, assinatura, NPS 24h depois. Devolução com coleta agendada.</div>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="split">
            <div className="reveal">
              <div className="eyebrow">Branded packaging</div>
              <h2 style={{ fontSize: 'clamp(28px,3.5vw,40px)', marginBottom: 18 }}>Sua marca, da loja ao unboxing.</h2>
              <p style={{ fontSize: 16, color: 'var(--cinza-med)', marginBottom: 18 }}>O destinatário final nunca sabe que a Navor existe. Vê sua marca na embalagem, na nota, no e-mail e no app de rastreamento. Operamos invisíveis pra que sua marca apareça inteira.</p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 14, fontSize: 15, color: 'var(--cinza-claro)' }}>
                <li>✓ Caixas, sacos e envelopes com sua arte</li>
                <li>✓ Papel de seda, papel kraft, fitas customizadas</li>
                <li>✓ Cartão de agradecimento, brindes, amostras</li>
                <li>✓ Tracking page white-label (URL custom)</li>
                <li>✓ E-mails transacionais com sua identidade</li>
                <li>✓ App Navor "invisível" — você nunca aparece</li>
              </ul>
            </div>
            <div className="reveal" style={{ background: 'linear-gradient(135deg, rgba(15,42,82,.95), rgba(10,31,61,.86)), var(--img-fulfillment) center/cover no-repeat', borderRadius: 24, padding: 48, border: '1px solid rgba(0,0,0,.55)', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ background: 'rgba(0,0,0,.4)', padding: 24, borderRadius: 16, marginBottom: 16, fontFamily: 'JetBrains Mono,monospace', fontSize: 12, lineHeight: 1.8, color: 'var(--cinza-claro)', border: '1px solid rgba(0,0,0,.5)' }}>
                  <div style={{ color: 'var(--cinza-med)' }}>// EMAIL DE EXPEDIÇÃO</div>
                  <div>De: <span style={{ color: 'var(--ciano)' }}>pedidos@SUA-MARCA.com</span></div>
                  <div>Para: <span style={{ color: 'var(--branco)' }}>cliente@email.com</span></div>
                  <div>Assunto: <span style={{ color: 'var(--branco)' }}>Seu pedido SUA-MARCA #29478</span></div>
                  <div style={{ marginTop: 12, color: 'var(--cinza-med)' }}>// Logo Navor: NUNCA aparece</div>
                  <div style={{ color: 'var(--verde)' }}>✓ Operação invisível</div>
                </div>
                <div style={{ background: 'rgba(0,0,0,.4)', padding: 24, borderRadius: 16, fontFamily: 'JetBrains Mono,monospace', fontSize: 12, lineHeight: 1.8, color: 'var(--cinza-claro)', border: '1px solid rgba(0,0,0,.5)' }}>
                  <div style={{ color: 'var(--cinza-med)' }}>// TRACKING PAGE</div>
                  <div>URL: <span style={{ color: 'var(--ciano)' }}>track.SUA-MARCA.com/29478</span></div>
                  <div style={{ color: 'var(--branco)' }}>Logo: SUA-MARCA</div>
                  <div style={{ color: 'var(--branco)' }}>Cores: SUA-PALETA</div>
                  <div style={{ color: 'var(--branco)' }}>Tipografia: SUA-FONTE</div>
                  <div style={{ marginTop: 12, color: 'var(--verde)' }}>✓ 100% white-label</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="dark">
        <div className="container">
          <div className="section-head center reveal">
            <div className="eyebrow">Modalidades de contrato</div>
            <h2>Modelo comercial conforme seu estágio.</h2>
          </div>
          <div className="grid-3">
            <div className="card reveal" style={{ padding: 36 }}>
              <div className="pill" style={{ marginBottom: 16 }}>STARTER</div>
              <h3 style={{ marginBottom: 8 }}>Pay-per-pedido</h3>
              <p style={{ marginBottom: 24 }}>Tarifa por pedido processado, sem custo fixo. Ideal para começar e validar.</p>
              <ul className="card-bullets">
                <li>Até 5.000 pedidos/mês</li>
                <li>Espaço compartilhado</li>
                <li>Suporte por email</li>
                <li>Onboarding em 7 dias</li>
              </ul>
            </div>
            <div className="card reveal" style={{ padding: 36, borderColor: 'var(--laranja)', boxShadow: '0 0 40px rgba(255,107,26,.15)' }}>
              <div className="pill orange" style={{ marginBottom: 16 }}>SCALE · POPULAR</div>
              <h3 style={{ marginBottom: 8 }}>Híbrido fixo + variável</h3>
              <p style={{ marginBottom: 24 }}>Tarifa por pedido + assinatura mensal. Para operações em crescimento sustentado.</p>
              <ul className="card-bullets">
                <li>5.000 a 50.000 pedidos/mês</li>
                <li>Zona dedicada física</li>
                <li>CSM dedicado</li>
                <li>Branded packaging incluso</li>
              </ul>
            </div>
            <div className="card reveal" style={{ padding: 36 }}>
              <div className="pill" style={{ marginBottom: 16 }}>ENTERPRISE</div>
              <h3 style={{ marginBottom: 8 }}>Operação dedicada</h3>
              <p style={{ marginBottom: 24 }}>Hub exclusivo ou squad dedicada. SLA contratual com bonificação.</p>
              <ul className="card-bullets">
                <li>50.000+ pedidos/mês</li>
                <li>Hub ou área exclusiva</li>
                <li>Squad técnica dedicada</li>
                <li>SLA contratual e bonificação</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="page-cta reveal">
            <div>
              <h3>Conectamos sua loja em 7 dias.</h3>
              <p>Demonstração da integração com sua plataforma + simulação de custo por pedido em 30 minutos.</p>
            </div>
            <Link href="/contato" className="btn btn-primary btn-lg">Agendar demo <span className="btn-arrow">→</span></Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
