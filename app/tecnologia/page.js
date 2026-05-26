import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

import { buildPageMetadata } from '@/shared/seo/metadata';

export const metadata = buildPageMetadata({
  title: 'Tecnologia · Navor OS',
  description: 'Navor OS: plataforma proprietária que unifica WMS, TMS, OMS e BI. APIs RESTful, SDKs Node.js e Python, webhooks idempotentes.',
  path: '/tecnologia',
});

export default function Page() {
  return (
    <>
      <Header active="tecnologia" />

      <section className="page-hero hero-tecnologia">
        <div className="grid-bg"></div>
        <div className="container">
          <div className="page-hero-inner">
            <div className="breadcrumbs">
              <Link href="/">início</Link>
              <span>/</span>
              <span>tecnologia</span>
            </div>
            <div className="eyebrow">Navor OS · Plataforma</div>
            <h1>O <span className="text-grad">sistema operacional</span> da sua logística.</h1>
            <p className="lead">WMS, TMS, OMS e BI em uma única plataforma event-driven. API-first, com SDKs oficiais em Node.js e Python. Disponibilidade 99,95% e SLA contratual de plataforma.</p>
            <div className="page-hero-ctas">
              <Link href="/contato" className="btn btn-primary">Agendar demo técnica <span className="btn-arrow">→</span></Link>
              <a href="#api" className="btn btn-ghost">Ver documentação</a>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="reveal" style={{ maxWidth: 920, margin: '0 auto' }}>
            <div className="stat-strip" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
              <div><div className="stat-strip-num">99,95<span className="unit">%</span></div><div className="stat-strip-label">Uptime contratual</div></div>
              <div><div className="stat-strip-num">15<span className="unit">s</span></div><div className="stat-strip-label">Atualização de eventos</div></div>
              <div><div className="stat-strip-num">28</div><div className="stat-strip-label">Integrações nativas</div></div>
              <div><div className="stat-strip-num">120<span className="unit">ms</span></div><div className="stat-strip-label">Latência média de API</div></div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Arquitetura</div>
            <h2>4 módulos, 1 plataforma, 0 emendas.</h2>
            <p>Não é um WMS conversando com um TMS conversando com um BI por arquivo CSV. É um sistema único, com eventos compartilhados em tempo real.</p>
          </div>
          <ol className="principles reveal" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
            <li>
              <div className="principle-num">01</div>
              <div className="principle-body">
                <h4>WMS</h4>
                <p>Warehouse Management. Estoque, endereçamento, picking, packing, inventário cíclico.</p>
              </div>
            </li>
            <li>
              <div className="principle-num">02</div>
              <div className="principle-body">
                <h4>TMS</h4>
                <p>Transportation Management. Roteirização, frota, motoristas, telemetria, tracking.</p>
              </div>
            </li>
            <li>
              <div className="principle-num">03</div>
              <div className="principle-body">
                <h4>OMS</h4>
                <p>Order Management. Pedidos, alocação multi-CD, antifraude, ciclo de vida do pedido.</p>
              </div>
            </li>
            <li>
              <div className="principle-num">04</div>
              <div className="principle-body">
                <h4>BI</h4>
                <p>Business Intelligence. Dashboards executivos, exports, conector Looker/Power BI/Tableau.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="alt" id="api">
        <div className="container">
          <div className="split">
            <div className="reveal">
              <div className="eyebrow">API Navor</div>
              <h2 style={{ fontSize: 'clamp(28px,3.5vw,40px)', marginBottom: 18 }}>REST + Webhooks. Sem mistério.</h2>
              <p style={{ fontSize: 16, color: 'var(--cinza-med)', marginBottom: 24 }}>OpenAPI 3.1, autenticação OAuth2, idempotency keys, paginação cursor-based. Documentação versionada por release semântica.</p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12, fontSize: 15, color: 'var(--cinza-claro)', marginBottom: 24 }}>
                <li>✓ 142 endpoints públicos documentados</li>
                <li>✓ Webhooks idempotentes com retry exponencial</li>
                <li>✓ SDKs oficiais: Node.js, Python, Go (em breve)</li>
                <li>✓ Sandbox isolado para teste sem custo</li>
                <li>✓ Versionamento semântico, deprecation com 12 meses</li>
                <li>✓ Status page pública: status.navor.com.br</li>
              </ul>
              <a href="#" className="btn btn-primary">Acessar documentação <span className="btn-arrow">→</span></a>
            </div>
            <div className="reveal">
              <div className="code-block">
                <span className="c">// Criar um pedido via API</span>{'\n'}
                <span className="k">POST</span> https://api.navor.com.br/v3/orders{'\n'}
                <span className="k">Authorization:</span> Bearer <span className="s">eyJhbGc...</span>{'\n'}
                <span className="k">Content-Type:</span> application/json{'\n'}
                <span className="k">Idempotency-Key:</span> <span className="s">order-29478</span>{'\n'}
                {'\n'}
                {'{'}{'\n'}
                {'  '}<span className="k">"reference"</span>: <span className="s">"#29478"</span>,{'\n'}
                {'  '}<span className="k">"customer"</span>: {'{'}{'\n'}
                {'    '}<span className="k">"name"</span>: <span className="s">"Ana Pereira"</span>,{'\n'}
                {'    '}<span className="k">"email"</span>: <span className="s">"ana@email.com"</span>,{'\n'}
                {'    '}<span className="k">"document"</span>: <span className="s">"123.456.789-00"</span>{'\n'}
                {'  }'},{'\n'}
                {'  '}<span className="k">"shipping_address"</span>: {'{'}{'\n'}
                {'    '}<span className="k">"zipcode"</span>: <span className="s">"01310-100"</span>,{'\n'}
                {'    '}<span className="k">"city"</span>: <span className="s">"São Paulo"</span>,{'\n'}
                {'    '}<span className="k">"state"</span>: <span className="s">"SP"</span>{'\n'}
                {'  }'},{'\n'}
                {'  '}<span className="k">"items"</span>: [{'\n'}
                {'    { '}<span className="k">"sku"</span>: <span className="s">"NV-SKU-001"</span>, <span className="k">"qty"</span>: <span className="v">2</span>{' }'}{'\n'}
                {'  '}],{'\n'}
                {'  '}<span className="k">"shipping_method"</span>: <span className="s">"same_day"</span>{'\n'}
                {'}'}{'\n'}
                {'\n'}
                <span className="c">// Resposta · 201 Created</span>{'\n'}
                {'{'}{'\n'}
                {'  '}<span className="k">"order_id"</span>: <span className="s">"ord_2A8nXk..."</span>,{'\n'}
                {'  '}<span className="k">"tracking_code"</span>: <span className="s">"NV-2287-4419-XK"</span>,{'\n'}
                {'  '}<span className="k">"eta"</span>: <span className="s">"2026-05-21T17:42:00-03:00"</span>,{'\n'}
                {'  '}<span className="k">"status"</span>: <span className="s">"received"</span>{'\n'}
                {'}'}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Eventos via Webhook</div>
            <h2>Você sabe o que está acontecendo antes do seu cliente perguntar.</h2>
            <p>Seis famílias de eventos cobrem todo o ciclo operacional, do pedido criado à exceção em rota — entregues com retry exponencial e idempotência garantida.</p>
          </div>

          <div className="integration-panel reveal">
            <div className="integration-group">
              <div className="integration-tier"><span className="pill orange">order.*</span> Eventos de pedido</div>
              <div className="integration-tags">
                <span>created</span><span>validated</span><span>picking</span><span>packed</span><span>shipped</span><span>delivered</span><span>returned</span><span>failed</span>
              </div>
            </div>
            <div className="integration-group">
              <div className="integration-tier"><span className="pill">shipment.*</span> Eventos de transporte</div>
              <div className="integration-tags">
                <span>dispatched</span><span>in_transit</span><span>out_for_delivery</span><span>attempted</span><span>exception</span><span>delivered</span>
              </div>
            </div>
            <div className="integration-group">
              <div className="integration-tier"><span className="pill">inventory.*</span> Eventos de estoque</div>
              <div className="integration-tags">
                <span>received</span><span>allocated</span><span>reserved</span><span>picked</span><span>returned</span><span>adjusted</span><span>low_stock_alert</span>
              </div>
            </div>
            <div className="integration-group">
              <div className="integration-tier"><span className="pill green">tracking.*</span> Eventos de rastreamento</div>
              <div className="integration-tags">
                <span>position_update (15s)</span><span>eta_changed</span><span>geofence_enter</span><span>geofence_exit</span>
              </div>
            </div>
            <div className="integration-group">
              <div className="integration-tier"><span className="pill orange">invoice.*</span> Eventos fiscais</div>
              <div className="integration-tags">
                <span>nfe_emitted</span><span>nfe_canceled</span><span>cte_emitted</span><span>mdfe_authorized</span>
              </div>
            </div>
            <div className="integration-group">
              <div className="integration-tier"><span className="pill">incident.*</span> Eventos de exceção</div>
              <div className="integration-tags">
                <span>delivery_failed</span><span>customer_not_found</span><span>damaged_package</span><span>robbery</span><span>route_deviation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="dark">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Segurança</div>
            <h2>Sua operação é nossa responsabilidade.</h2>
            <p>Investimos em segurança como se fôssemos um banco porque a operação dos nossos clientes não pode parar.</p>
          </div>
          <div className="grid-3">
            <div className="card reveal" style={{ textAlign: 'left' }}>
              <div className="card-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L4 7v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V7l-8-5z" /></svg></div>
              <h3>Certificações & SLA</h3>
              <ul className="card-bullets">
                <li>ISO 27001 com auditoria externa anual</li>
                <li>SLA contratual de 99,95% uptime</li>
                <li>Crédito automático em caso de descumprimento</li>
                <li>LGPD compliant: DPO designado e ROPA documentado</li>
              </ul>
            </div>
            <div className="card reveal" style={{ textAlign: 'left' }}>
              <div className="card-icon cyan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg></div>
              <h3>Criptografia & acesso</h3>
              <ul className="card-bullets">
                <li>TLS 1.3 em trânsito, AES-256 em repouso</li>
                <li>Dados sensíveis tokenizados</li>
                <li>SSO via SAML 2.0 com SCIM provisioning</li>
                <li>MFA obrigatório para acesso administrativo</li>
              </ul>
            </div>
            <div className="card reveal" style={{ textAlign: 'left' }}>
              <div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg></div>
              <h3>Continuidade & DR</h3>
              <ul className="card-bullets">
                <li>Backups multi-região AWS geo-redundantes</li>
                <li>RTO 4h · RPO 15min contratuais</li>
                <li>Teste de Disaster Recovery trimestral</li>
                <li>Direitos do titular automatizados via API</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="page-cta reveal">
            <div>
              <h3>Quer um deep-dive técnico do Navor OS?</h3>
              <p>Sessão de 1h com nossa CTO para times de TI/Engenharia: arquitetura, segurança, integração e roadmap.</p>
            </div>
            <Link href="/contato" className="btn btn-primary btn-lg">Agendar sessão <span className="btn-arrow">→</span></Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
