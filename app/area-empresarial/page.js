import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LoginForm from '@/components/LoginForm';

import { buildPageMetadata } from '@/shared/seo/metadata';

export const metadata = buildPageMetadata({
  title: 'Área empresarial',
  description: 'Portal Navor para clientes empresariais. Dashboards, pedidos, tracking, relatórios e API.',
  path: '/area-empresarial',
});

export default function Page() {
  return (
    <>
      <Header />

      <div className="login-shell">
        <div className="login-card reveal">
          <div className="login-side">
            <div className="eyebrow" style={{ color: 'rgba(255,255,255,.85)' }}>Portal cliente</div>
            <h2>Sua operação Navor, sob seu controle.</h2>
            <p>Acesse todos os pedidos, dashboards executivos, exportação de relatórios e gestão de usuários do seu time.</p>
            <ul className="login-features">
              <li>Visão consolidada de OTIF, OCT, custo por pedido</li>
              <li>Acompanhamento em tempo real de toda a frota</li>
              <li>Exportação para Looker, Power BI, Tableau</li>
              <li>Abertura de tickets com SLA de resposta</li>
              <li>Gestão de usuários e perfis de acesso</li>
              <li>Faturamento, NFs e CT-es disponíveis</li>
            </ul>

            <div style={{ marginTop: 36, padding: 20, background: 'rgba(0,0,0,.3)', border: '1px solid rgba(0,0,0,.5)', borderRadius: 12 }}>
              <div style={{ fontSize: 11, color: 'var(--ciano)', fontWeight: 600, letterSpacing: '.08em', marginBottom: 8 }}>⚡ NOVIDADE</div>
              <div style={{ fontSize: 14, color: 'var(--cinza-claro)', lineHeight: 1.6 }}>Navor OS v3.2 disponível com nova visualização de mapa em tempo real e exportação de dados em formato Parquet.</div>
            </div>
          </div>

          <div className="login-form-wrap">
            <h3>Entrar no portal</h3>
            <p>Use seu e-mail corporativo cadastrado.</p>
            <LoginForm />

            <div style={{ marginTop: 32, paddingTop: 24, borderTop: '1px solid rgba(0,0,0,.5)', fontSize: 13, color: 'var(--cinza-med)', textAlign: 'center' }}>
              Ainda não é cliente? <Link href="/contato" style={{ color: 'var(--ciano)', fontWeight: 600 }}>Fale com vendas</Link>
            </div>
          </div>
        </div>
      </div>

      <section className="dark">
        <div className="container">
          <div className="section-head center reveal">
            <div className="eyebrow">O que você encontra no portal</div>
            <h2>Tudo da sua operação em um único lugar.</h2>
          </div>

          <div className="grid-2">
            <div className="card reveal" style={{ textAlign: 'left' }}>
              <div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg></div>
              <h3>Operação em tempo real</h3>
              <ul className="card-bullets">
                <li>Dashboards executivos: OTIF, OCT, custo por pedido, NPS e acurácia com filtros por hub e vertical</li>
                <li>Pedidos atualizados a cada 15s, com filtros avançados e ações em lote</li>
                <li>Mapa operacional ao vivo da frota, com ETA, alertas e exceções</li>
              </ul>
            </div>

            <div className="card reveal" style={{ textAlign: 'left' }}>
              <div className="card-icon cyan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg></div>
              <h3>Integrações & API</h3>
              <ul className="card-bullets">
                <li>Gestão de API keys, webhooks e monitoramento de latência</li>
                <li>Ambiente sandbox para testes antes de promover em produção</li>
                <li>Exportação para Looker, Power BI, Tableau e formato Parquet</li>
              </ul>
            </div>

            <div className="card reveal" style={{ textAlign: 'left' }}>
              <div className="card-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="8.5" cy="7" r="4" /><path d="M20 8v6m3-3h-6" /></svg></div>
              <h3>Governança & suporte</h3>
              <ul className="card-bullets">
                <li>Cadastro do time com perfis admin, financeiro, operacional e visualizador, com auditoria de ações</li>
                <li>Central de tickets com SLA visível e escalation automático em caso de demora</li>
                <li>Relatórios contratuais mensais automatizados com 8 KPIs e análise de tendência</li>
              </ul>
            </div>

            <div className="card reveal" style={{ textAlign: 'left' }}>
              <div className="card-icon" style={{ background: 'rgba(201,169,97,.1)', color: 'var(--dourado)' }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg></div>
              <h3>Faturamento & conta</h3>
              <ul className="card-bullets">
                <li>Notas fiscais, CT-es, faturas em aberto e histórico de pagamento</li>
                <li>Antecipação de pagamento e configuração de notificações pela plataforma</li>
                <li>Branding (logo e cores) para tracking white-label e política de retorno</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="page-cta reveal">
            <div>
              <h3>Precisa de ajuda para acessar?</h3>
              <p>Equipe de suporte 24/7 disponível para esclarecer dúvidas de acesso, SSO ou reset de senha.</p>
            </div>
            <a href="mailto:suporte@navor.com.br" className="btn btn-primary btn-lg">Falar com suporte <span className="btn-arrow">→</span></a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
