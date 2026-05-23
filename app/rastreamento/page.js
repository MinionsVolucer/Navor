import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import RastreamentoForm from '@/components/RastreamentoForm';

export const metadata = {
  title: 'Rastreamento Navor',
  description: 'Rastreie seu pedido Navor em tempo real. Atualização a cada 15 segundos, ETA dinâmico e notificações automáticas.',
};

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
            <div className="eyebrow">Estados possíveis</div>
            <h2>O que cada status significa.</h2>
            <p>Transparência radical é nosso princípio. Cada estado tem definição clara e SLA associado.</p>
          </div>
          <div className="grid-2">
            <div className="card reveal" style={{ padding: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}><span className="pill orange">CRIADO</span></div>
              <h3>Pedido recebido</h3>
              <p>O pedido entrou na Navor OS e está em validação. Tipicamente passa para o próximo estado em {'<'} 5 minutos.</p>
            </div>
            <div className="card reveal" style={{ padding: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}><span className="pill">EM SEPARAÇÃO</span></div>
              <h3>Picking em andamento</h3>
              <p>Operador (ou AGV) está coletando os SKUs nas estantes. Tempo médio: 12 segundos por item.</p>
            </div>
            <div className="card reveal" style={{ padding: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}><span className="pill">EMBALADO</span></div>
              <h3>Conferido e embalado</h3>
              <p>Volume foi conferido por scanner, embalado e está aguardando expedição. Etiqueta de transporte gerada.</p>
            </div>
            <div className="card reveal" style={{ padding: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}><span className="pill green">EXPEDIDO</span></div>
              <h3>Saiu do hub</h3>
              <p>Carga foi expedida, lacrada e está com o motorista. Telemetria de bordo ativa.</p>
            </div>
            <div className="card reveal" style={{ padding: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}><span className="pill" style={{ background: 'rgba(0,194,255,.1)', color: 'var(--ciano)' }}>EM TRÂNSITO</span></div>
              <h3>Em movimento</h3>
              <p>Posição atualizada a cada 15 segundos. ETA recalculado dinamicamente conforme trânsito e clima.</p>
            </div>
            <div className="card reveal" style={{ padding: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}><span className="pill" style={{ background: 'rgba(255,107,26,.1)', color: 'var(--laranja)' }}>SAIU PARA ENTREGA</span></div>
              <h3>Last mile ativo</h3>
              <p>Volume está na rota final de entrega. Destinatário recebe SMS/email com janela de 2h.</p>
            </div>
            <div className="card reveal" style={{ padding: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}><span className="pill green">ENTREGUE</span></div>
              <h3>Sucesso</h3>
              <p>Carga entregue ao destinatário. Foto e assinatura digital arquivadas. NPS automático em 24h.</p>
            </div>
            <div className="card reveal" style={{ padding: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}><span className="pill" style={{ background: 'rgba(230,57,70,.1)', color: 'var(--vermelho)' }}>EXCEÇÃO</span></div>
              <h3>Anomalia detectada</h3>
              <p>Atraso, tentativa frustrada, endereço incorreto ou desvio de rota. Suporte é acionado automaticamente.</p>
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
