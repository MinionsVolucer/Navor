import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import RastreamentoForm from '@/components/RastreamentoForm';

import { buildPageMetadata } from '@/shared/seo/metadata';

export const metadata = buildPageMetadata({
  title: 'Rastreamento',
  description: 'Rastreie seu pedido Navor em tempo real. Atualização a cada 15 segundos, ETA dinâmico e notificações automáticas.',
  path: '/rastreamento',
});

export default function Page() {
  return (
    <>
      <Header active="rastreamento" />

      <section className="page-hero hero-rastreamento">
        <div className="grid-bg"></div>
        <div className="container">
          <div className="page-hero-inner">
            <div className="breadcrumbs"><Link href="/">início</Link><span>/</span><span>rastreamento</span></div>
            <div className="eyebrow">Rastreamento Navor</div>
            <h1>Onde está sua <span className="text-grad">carga?</span></h1>
            <p className="lead">Digite o código Navor que você recebeu por e-mail ou que aparece no seu painel empresarial. Atualizamos a posição a cada 15 segundos.</p>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 40 }}>
        <div className="container">
          <RastreamentoForm />
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Ciclo de vida do pedido</div>
            <h2>O que cada status significa.</h2>
            <p>Transparência radical é nosso princípio. Cada estado tem definição clara e SLA associado.</p>
          </div>

          <ol className="milestones reveal" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
            <li>
              <div className="milestone-year">01</div>
              <div className="milestone-content">
                <div className="milestone-title">Criado</div>
                <div className="milestone-text">Pedido entrou na Navor OS e está em validação. Avança em &lt; 5 min.</div>
              </div>
            </li>
            <li>
              <div className="milestone-year">02</div>
              <div className="milestone-content">
                <div className="milestone-title">Em separação</div>
                <div className="milestone-text">Operador ou AGV coleta os SKUs nas estantes. Média de 12s por item.</div>
              </div>
            </li>
            <li>
              <div className="milestone-year">03</div>
              <div className="milestone-content">
                <div className="milestone-title">Embalado</div>
                <div className="milestone-text">Conferência por scanner concluída. Etiqueta de transporte gerada.</div>
              </div>
            </li>
            <li>
              <div className="milestone-year">04</div>
              <div className="milestone-content">
                <div className="milestone-title">Expedido</div>
                <div className="milestone-text">Carga lacrada com o motorista. Telemetria de bordo ativa.</div>
              </div>
            </li>
            <li>
              <div className="milestone-year">05</div>
              <div className="milestone-content">
                <div className="milestone-title">Em trânsito</div>
                <div className="milestone-text">Posição atualizada a cada 15s. ETA dinâmico por trânsito e clima.</div>
              </div>
            </li>
            <li>
              <div className="milestone-year">06</div>
              <div className="milestone-content">
                <div className="milestone-title">Saiu para entrega</div>
                <div className="milestone-text">Last mile ativo. Destinatário recebe SMS/email com janela de 2h.</div>
              </div>
            </li>
            <li>
              <div className="milestone-year">07</div>
              <div className="milestone-content">
                <div className="milestone-title">Entregue</div>
                <div className="milestone-text">Foto e assinatura digital arquivadas. NPS automático em 24h.</div>
              </div>
            </li>
            <li>
              <div className="milestone-year">08</div>
              <div className="milestone-content">
                <div className="milestone-title">Exceção</div>
                <div className="milestone-text">Anomalia detectada (atraso, endereço, desvio). Suporte acionado.</div>
              </div>
            </li>
          </ol>

          <div className="grid-3" style={{ marginTop: 48 }}>
            <div className="card reveal" style={{ textAlign: 'left' }}>
              <span className="pill green">EM ANDAMENTO</span>
              <h3 style={{ marginTop: 18 }}>Estados saudáveis</h3>
              <ul className="card-bullets">
                <li>Criado, em separação, embalado, expedido — fluxo padrão dentro de SLA</li>
                <li>Em trânsito com ETA recalculado a cada atualização de telemetria</li>
                <li>Saiu para entrega aciona janela de 2h ao destinatário final</li>
              </ul>
            </div>

            <div className="card reveal" style={{ textAlign: 'left' }}>
              <span className="pill orange">SUCESSO</span>
              <h3 style={{ marginTop: 18 }}>Entrega concluída</h3>
              <ul className="card-bullets">
                <li>Foto, assinatura digital e geo-tag arquivados para auditoria</li>
                <li>NPS automático ao destinatário em até 24h após a entrega</li>
                <li>Comprovante disponível na área empresarial e via webhook</li>
              </ul>
            </div>

            <div className="card reveal" style={{ textAlign: 'left' }}>
              <span className="pill" style={{ background: 'rgba(230,57,70,.1)', color: 'var(--vermelho)' }}>EXCEÇÃO</span>
              <h3 style={{ marginTop: 18 }}>Quando algo desvia</h3>
              <ul className="card-bullets">
                <li>Atraso, tentativa frustrada, endereço incorreto ou desvio de rota</li>
                <li>Torre de controle aciona resposta automática em &lt; 5 min</li>
                <li>Status muda apenas após plano de ação confirmado pelo time</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Perguntas frequentes</div>
            <h2>Sobre seu rastreamento.</h2>
          </div>
          <div className="faq reveal">
            <div className="faq-item">
              <button className="faq-question">Não recebi o código de rastreamento. Onde encontro?<span className="plus">+</span></button>
              <div className="faq-answer"><div className="faq-answer-inner">O código é enviado por e-mail e SMS pela loja onde você comprou. Se você é cliente empresarial Navor, acesse a área empresarial e veja todos os códigos. Se ainda não encontrou, entre em contato com a loja onde fez a compra não temos acesso a dados pessoais sem autorização do remetente.</div></div>
            </div>
            <div className="faq-item">
              <button className="faq-question">O ETA mudou várias vezes. Por quê?<span className="plus">+</span></button>
              <div className="faq-answer"><div className="faq-answer-inner">O ETA é recalculado dinamicamente. Trânsito intenso, fechamento de via, paradas adicionais e clima impactam a estimativa. Preferimos te dar a previsão mais honesta possível em cada momento do que uma estimativa fixa que não se cumpre.</div></div>
            </div>
            <div className="faq-item">
              <button className="faq-question">Meu pedido está em "exceção". O que fazer?<span className="plus">+</span></button>
              <div className="faq-answer"><div className="faq-answer-inner">Exceção significa que detectamos uma anomalia e nossa torre de controle já está agindo (resposta em {'<'} 5 min). Em geral, o problema é resolvido sem necessidade de ação do destinatário. Se persistir por mais de 4h, recomendamos contatar o suporte: contato@navor.com.br.</div></div>
            </div>
            <div className="faq-item">
              <button className="faq-question">Posso reagendar a entrega?<span className="plus">+</span></button>
              <div className="faq-answer"><div className="faq-answer-inner">Sim. Quando o pedido está em "saiu para entrega", você recebe um link para escolher janela de 2h dentro do dia. Reagendamento para outro dia depende da política de cada loja remetente.</div></div>
            </div>
            <div className="faq-item">
              <button className="faq-question">É possível ter notificações em tempo real?<span className="plus">+</span></button>
              <div className="faq-answer"><div className="faq-answer-inner">Sim por padrão, enviamos SMS e e-mail nos eventos: expedido, saiu para entrega, entrega tentada e entregue. Se você é cliente empresarial, pode ativar webhooks para receber todos os eventos via API.</div></div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="page-cta reveal">
            <div>
              <h3>Quer integrar nosso rastreamento ao seu site?</h3>
              <p>Tracking white-label completo em até 7 dias, com sua marca. Sem ver Navor em nenhum lugar só você.</p>
            </div>
            <Link href="/contato" className="btn btn-primary btn-lg">Falar com vendas <span className="btn-arrow">→</span></Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
