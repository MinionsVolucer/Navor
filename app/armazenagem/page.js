import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

import { buildPageMetadata } from '@/shared/seo/metadata';

export const metadata = buildPageMetadata({
  title: 'Armazenagem',
  description: 'Armazenagem inteligente Navor: picking por luz e voz, AGVs, drones de inventário e acurácia ≥ 99,7%.',
  path: '/armazenagem',
});

export default function Page() {
  return (
    <>
      <Header />

      <section className="page-hero hero-armazenagem">
        <div className="grid-bg"></div>
        <div className="container">
          <div className="page-hero-inner">
            <div className="breadcrumbs">
              <Link href="/">início</Link>
              <span>/</span>
              <Link href="/servicos">serviços</Link>
              <span>/</span>
              <span>armazenagem</span>
            </div>
            <div className="eyebrow">Armazenagem inteligente</div>
            <h1>Estoque que pensa, organiza e <span className="text-grad">se conta sozinho.</span></h1>
            <p className="lead">Picking por luz e voz, AGVs em hubs flagship, drones de inventário em estantes altas e acurácia mínima contratual de 99,7%. Sua operação física com inteligência de software.</p>
            <div className="page-hero-ctas">
              <Link href="/contato" className="btn btn-primary">Conhecer hub automatizado <span className="btn-arrow">→</span></Link>
              <a href="#tipos" className="btn btn-ghost">Ver tipos de armazenagem</a>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="reveal" style={{ maxWidth: 920, margin: '0 auto' }}>
            <div className="stat-strip" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
              <div><div className="stat-strip-num">99,7<span className="unit">%</span></div><div className="stat-strip-label">Acurácia mínima contratual</div></div>
              <div><div className="stat-strip-num">4.200</div><div className="stat-strip-label">Picks/hora · hub flagship</div></div>
              <div><div className="stat-strip-num">24</div><div className="stat-strip-label">AGVs ativos · Cajamar</div></div>
              <div><div className="stat-strip-num">12<span className="unit">s</span></div><div className="stat-strip-label">Tempo médio por pick</div></div>
            </div>
          </div>
        </div>
      </section>

      <section id="tipos">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Tipos de armazenagem</div>
            <h2>Operamos toda classe de carga exceto a que não cuidaríamos do nosso próprio negócio.</h2>
          </div>

          <div className="grid-2">
            <div className="card reveal" style={{ textAlign: 'left' }}>
              <div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" /></svg></div>
              <h3>Carga seca + alfandegada</h3>
              <ul className="card-bullets">
                <li>Estanteria porta-pallet, drive-in e push-back para indústria, e-commerce e bens duráveis</li>
                <li>Recintos especiais em Itajaí e Cajamar para mercadoria importada com suspensão tributária</li>
                <li>Desembaraço e DUE eletrônico integrados ao Navor OS</li>
              </ul>
            </div>
            <div className="card reveal" style={{ textAlign: 'left' }}>
              <div className="card-icon cyan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 12h20M12 2v20" /></svg></div>
              <h3>Cadeia fria 2-8°C e congelados -18°C</h3>
              <ul className="card-bullets">
                <li>Câmaras GDP-certificadas com monitoramento contínuo IoT e gerador redundante</li>
                <li>Antessala de transição e controle de umidade para -18°C</li>
                <li>Alarme em desvio térmico e calçados antiderrapantes para equipe</li>
              </ul>
            </div>
            <div className="card reveal" style={{ textAlign: 'left' }}>
              <div className="card-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L4 7v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V7l-8-5z" /></svg></div>
              <h3>Carga controlada</h3>
              <ul className="card-bullets">
                <li>Produtos químicos ADR e defensivos agrícolas em cells dedicadas</li>
                <li>Ventilação forçada, contenção primária e secundária</li>
                <li>Equipe treinada NR-20 com apólice específica por classe</li>
              </ul>
            </div>
            <div className="card reveal" style={{ textAlign: 'left' }}>
              <div className="card-icon" style={{ background: 'rgba(201,169,97,.1)', color: 'var(--dourado)' }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg></div>
              <h3>Sala-cofre · alto valor</h3>
              <ul className="card-bullets">
                <li>Eletrônicos premium, joalherias e peças sensíveis</li>
                <li>Biometria, câmeras 4K com IA e lacre serializado</li>
                <li>Apólice dedicada para cargas high-end</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="container">
          <div className="split">
            <div className="reveal">
              <div className="eyebrow">Tecnologias de picking</div>
              <h2 style={{ fontSize: 'clamp(28px,3.5vw,40px)', marginBottom: 18 }}>Cada pick é orquestrado pela tecnologia certa.</h2>
              <p style={{ fontSize: 16, color: 'var(--cinza-med)', marginBottom: 8 }}>Não acreditamos em "uma solução para tudo". Combinamos métodos conforme o tipo de SKU, cadência e margem de erro tolerável.</p>

              <div style={{ marginTop: 20 }}>
                <div className="feature-row">
                  <div className="feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 18v-6m0 0V6m0 6h6m-6 0H6" /><circle cx="12" cy="12" r="10" /></svg></div>
                  <div><h4>Pick-to-light</h4><p>LEDs sinalizam posição e quantidade. Erros de picking abaixo de 0,05%.</p></div>
                </div>
                <div className="feature-row">
                  <div className="feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8" /></svg></div>
                  <div><h4>Voice picking</h4><p>Operador opera mãos livres, comandos de voz, confirmação por código. Padrão para picking unitário.</p></div>
                </div>
                <div className="feature-row">
                  <div className="feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" /><rect x="7" y="7" width="3" height="3" /><rect x="14" y="7" width="3" height="3" /><rect x="7" y="14" width="3" height="3" /></svg></div>
                  <div><h4>RF scanner com WMS</h4><p>Coletores rugged conectados ao Navor OS. Para inbound, movimentação interna e auditoria.</p></div>
                </div>
                <div className="feature-row">
                  <div className="feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33" /></svg></div>
                  <div><h4>AGVs autônomos</h4><p>Veículos autoguiados levam mercadorias até estações de picking. Operam 24/7 sem operador.</p></div>
                </div>
                <div className="feature-row">
                  <div className="feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 1 1-9-9c2.5 0 4.7 1 6.3 2.7" /><path d="M21 3v6h-6" /></svg></div>
                  <div><h4>Sorter automático</h4><p>Esteira inteligente com scanners. Capacidade de 4.200 itens/hora no hub Cajamar.</p></div>
                </div>
                <div className="feature-row">
                  <div className="feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3" /><path d="M12 1v4m0 14v4m-9-9H1m22 0h-2" /></svg></div>
                  <div><h4>Drones de inventário</h4><p>Drones com leitor RFID sobrevoam estantes altas, escaneando 5.000 posições/hora. Inventário noturno automatizado.</p></div>
                </div>
              </div>
            </div>

            <div className="reveal">
              <div className="dashboard" style={{ position: 'relative', inset: 'auto', height: 'auto' }}>
                <div className="dash-header">
                  <div className="dash-title"><span className="live-dot"></span>WMS · HUB CAJAMAR</div>
                  <div className="dash-meta mono">PICK CYCLE 14:31</div>
                </div>
                <div className="dash-stats">
                  <div className="dash-stat"><div className="dash-stat-label">PICKS HOJE</div><div className="dash-stat-value">34.218</div></div>
                  <div className="dash-stat"><div className="dash-stat-label">ERRO</div><div className="dash-stat-value">0,04<span style={{ fontSize: 14, color: 'var(--cinza-med)' }}>%</span></div></div>
                  <div className="dash-stat"><div className="dash-stat-label">AGVs</div><div className="dash-stat-value">24/24</div></div>
                </div>
                <div style={{ background: 'rgba(0,0,0,.3)', padding: 14, borderRadius: 12, border: '1px solid rgba(0,0,0,.5)' }}>
                  <div style={{ fontSize: 11, color: 'var(--cinza-med)', letterSpacing: '.08em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 10 }}>FILA DE ORDENS · LIVE</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontFamily: 'JetBrains Mono,monospace', fontSize: 11 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: 8, background: 'rgba(0,184,113,.06)', borderRadius: 6 }}><span>ORD-29478 · 14 itens</span><span style={{ color: 'var(--verde)' }}>PICK ✓</span></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: 8, background: 'rgba(255,107,26,.06)', borderRadius: 6 }}><span>ORD-29479 · 8 itens</span><span style={{ color: 'var(--laranja)' }}>PICKING</span></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: 8, background: 'rgba(0,194,255,.06)', borderRadius: 6 }}><span>ORD-29480 · 22 itens</span><span style={{ color: 'var(--ciano)' }}>QUEUE</span></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: 8, background: 'rgba(0,194,255,.06)', borderRadius: 6 }}><span>ORD-29481 · 3 itens</span><span style={{ color: 'var(--ciano)' }}>QUEUE</span></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: 8, background: 'rgba(0,194,255,.06)', borderRadius: 6 }}><span>ORD-29482 · 11 itens</span><span style={{ color: 'var(--ciano)' }}>QUEUE</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Gestão de inventário</div>
            <h2>Inventário cíclico, contínuo, sem parar a operação.</h2>
            <p>Acabou a era da contagem anual com operação congelada. Inventariamos enquanto entregamos.</p>
          </div>

          <div className="exec-row reveal">
            <h4>Como mantemos a acurácia ≥ 99,7%</h4>
            <ul>
              <li><strong>Contagem cíclica por classe ABC</strong> — A mensal, B trimestral, C semestral, com plano automatizado.</li>
              <li><strong>Reconciliação ERP-WMS a cada 5 minutos</strong> — discrepâncias entre WMS Navor e seu ERP geram alerta imediato.</li>
              <li><strong>Relatórios de acurácia contínuos</strong> — dashboard por SKU, posição e categoria com plano de ação automático para itens críticos.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="dark">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Perguntas frequentes</div>
            <h2>Dúvidas comuns sobre armazenagem Navor.</h2>
          </div>
          <div className="faq reveal">
            <div className="faq-item"><button className="faq-question">Vocês armazenam carga perigosa classe ADR?<span className="plus">+</span></button><div className="faq-answer"><div className="faq-answer-inner">Sim. Operamos defensivos agrícolas, químicos e classes ADR 3, 6 e 8 em cells dedicadas com contenção, ventilação forçada e equipe treinada NR-20. Apólice contratada conforme classe.</div></div></div>
            <div className="faq-item"><button className="faq-question">Qual é o lead time entre recebimento e disponibilidade no estoque?<span className="plus">+</span></button><div className="faq-answer"><div className="faq-answer-inner">Para SKUs sem inspeção especial: {'<'} 4 horas após chegada no hub. Para itens regulados (farma, importados): 24 a 48 horas conforme exigência de quarentena ou conferência alfandegária.</div></div></div>
            <div className="faq-item"><button className="faq-question">Como vocês garantem a acurácia de 99,7%?<span className="plus">+</span></button><div className="faq-answer"><div className="faq-answer-inner">Combinação de inventário cíclico contínuo, picking com luz/voz (reduz erro humano), drones de inventário noturno em estantes altas e reconciliação automática WMS/ERP a cada 5 minutos. Quando há desvio, alerta automático em {'<'} 15 minutos.</div></div></div>
            <div className="faq-item"><button className="faq-question">É possível ter zona dedicada exclusiva para nossa operação?<span className="plus">+</span></button><div className="faq-answer"><div className="faq-answer-inner">Sim, oferecemos três modelos: (1) zona dedicada física, com endereçamento exclusivo; (2) operação 100% dedicada em hub exclusivo (a partir de 5.000 m²); (3) operação compartilhada com identidade visual e processos isolados. A escolha depende do volume e da exigência de SLA.</div></div></div>
            <div className="faq-item"><button className="faq-question">Vocês integram com WMS próprio do cliente?<span className="plus">+</span></button><div className="faq-answer"><div className="faq-answer-inner">Sim via API ou EDI conforme preferência. Em geral, recomendamos integração direta com o ERP do cliente (SAP, Oracle, TOTVS, Bling, Tiny) para reduzir camadas. Mas se você opera com WMS próprio, há conectores oficiais para os principais sistemas do mercado.</div></div></div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="page-cta reveal">
            <div>
              <h3>Quer ver o WMS em ação?</h3>
              <p>Demonstração ao vivo do Navor OS WMS com squad técnica, em 45 minutos. Foco em integração com seu ERP.</p>
            </div>
            <Link href="/contato" className="btn btn-primary btn-lg">Solicitar demo <span className="btn-arrow">→</span></Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
