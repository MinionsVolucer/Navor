import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Tecnologia · Navor OS Navor',
  description: 'Navor OS: plataforma proprietária que unifica WMS, TMS, OMS e BI. APIs RESTful, SDKs Node.js e Python, webhooks idempotentes.',
};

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
          <div className="grid-4">
            <div className="stat-box reveal"><div className="stat-num">99,95<span className="unit">%</span></div><div className="stat-label">Uptime contratual</div></div>
            <div className="stat-box reveal"><div className="stat-num">15<span className="unit">s</span></div><div className="stat-label">Atualização de eventos</div></div>
            <div className="stat-box reveal"><div className="stat-num">28</div><div className="stat-label">Integrações nativas</div></div>
            <div className="stat-box reveal"><div className="stat-num">120<span className="unit">ms</span></div><div className="stat-label">Latência média de API</div></div>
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
          <div className="grid-4">
            <div className="card reveal" style={{ padding: 28 }}><div className="card-icon" style={{ background: 'rgba(255,107,26,.1)', color: 'var(--laranja)' }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></svg></div><h3>WMS</h3><p>Warehouse Management. Estoque, endereçamento, picking, packing, inventário cíclico.</p></div>
            <div className="card reveal" style={{ padding: 28 }}><div className="card-icon cyan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="6" cy="18" r="2" /><circle cx="18" cy="18" r="2" /><path d="M2 18V8a1 1 0 0 1 1-1h11v11M14 9h4l4 4v5h-2" /></svg></div><h3>TMS</h3><p>Transportation Management. Roteirização, frota, motoristas, telemetria, tracking.</p></div>
            <div className="card reveal" style={{ padding: 28 }}><div className="card-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /></svg></div><h3>OMS</h3><p>Order Management. Pedidos, alocação multi-CD, antifraude, ciclo de vida do pedido.</p></div>
            <div className="card reveal" style={{ padding: 28 }}><div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg></div><h3>BI</h3><p>Business Intelligence. Dashboards executivos, exports, conector Looker/Power BI/Tableau.</p></div>
          </div>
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
          </div>
          <div className="grid-3">
            <div className="card reveal"><span className="pill orange">order.*</span><h3 style={{ marginTop: 16 }}>Eventos de pedido</h3><p>created, validated, picking, packed, shipped, delivered, returned, failed.</p></div>
            <div className="card reveal"><span className="pill">shipment.*</span><h3 style={{ marginTop: 16 }}>Eventos de transporte</h3><p>dispatched, in_transit, out_for_delivery, attempted, exception, delivered.</p></div>
            <div className="card reveal"><span className="pill">inventory.*</span><h3 style={{ marginTop: 16 }}>Eventos de estoque</h3><p>received, allocated, reserved, picked, returned, adjusted, low_stock_alert.</p></div>
            <div className="card reveal"><span className="pill green">tracking.*</span><h3 style={{ marginTop: 16 }}>Eventos de rastreamento</h3><p>position_update (15s), eta_changed, geofence_enter, geofence_exit.</p></div>
            <div className="card reveal"><span className="pill orange">invoice.*</span><h3 style={{ marginTop: 16 }}>Eventos fiscais</h3><p>nfe_emitted, nfe_canceled, cte_emitted, mdfe_authorized.</p></div>
            <div className="card reveal"><span className="pill">incident.*</span><h3 style={{ marginTop: 16 }}>Eventos de exceção</h3><p>delivery_failed, customer_not_found, damaged_package, robbery, route_deviation.</p></div>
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
            <div className="card reveal"><div className="card-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L4 7v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V7l-8-5z" /></svg></div><h3>ISO 27001</h3><p>Sistema de gestão de segurança da informação certificado. Auditoria externa anual.</p></div>
            <div className="card reveal"><div className="card-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg></div><h3>Criptografia E2E</h3><p>TLS 1.3 em trânsito, AES-256 em repouso. Dados sensíveis tokenizados.</p></div>
            <div className="card reveal"><div className="card-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg></div><h3>SLA de plataforma</h3><p>99,95% uptime contratual. Crédito automático em caso de descumprimento.</p></div>
            <div className="card reveal"><div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg></div><h3>Backups geo-redundantes</h3><p>Backups multi-região AWS, RTO 4h, RPO 15min. Teste de DR trimestral.</p></div>
            <div className="card reveal"><div className="card-icon cyan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3" /><path d="M12 1v6m0 10v6M4.22 4.22l4.24 4.24m7.07 7.07l4.24 4.24M1 12h6m10 0h6M4.22 19.78l4.24-4.24m7.07-7.07l4.24-4.24" /></svg></div><h3>SSO & MFA</h3><p>SAML 2.0, SCIM provisioning, MFA obrigatório para acesso administrativo.</p></div>
            <div className="card reveal"><div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg></div><h3>LGPD compliant</h3><p>DPO designado, ROPA documentado, direitos do titular automatizados via API.</p></div>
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
