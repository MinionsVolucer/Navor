import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

import { buildPageMetadata } from '@/shared/seo/metadata';

export const metadata = buildPageMetadata({
  title: 'Distribuição & Last Mile',
  description: 'Distribuição e last mile Navor: frota dedicada, ETA dinâmico em 15s, cobertura nacional. SLA contratual de OTIF ≥ 98%.',
  path: '/distribuicao',
});

export default function Page() {
  return (
    <>
      <Header />

      <section className="page-hero hero-distribuicao">
        <div className="grid-bg"></div>
        <div className="container">
          <div className="page-hero-inner">
            <div className="breadcrumbs">
              <Link href="/">início</Link>
              <span>/</span>
              <Link href="/servicos">serviços</Link>
              <span>/</span>
              <span>distribuição</span>
            </div>
            <div className="eyebrow">Distribuição & last mile</div>
            <h1>Entrega que <span className="text-grad">não acaba na porta</span> começa nela.</h1>
            <p className="lead">Frota dedicada com telemetria de bordo, ETA recalculado dinamicamente a cada 15 segundos e janelas urbanas otimizadas por algoritmo. Da expedição ao destinatário final, sob o mesmo SLA.</p>
            <div className="page-hero-ctas">
              <Link href="/contato" className="btn btn-primary">Simular cobertura <span className="btn-arrow">→</span></Link>
              <a href="#malha" className="btn btn-ghost">Ver malha de distribuição</a>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="reveal" style={{ maxWidth: 920, margin: '0 auto' }}>
            <div className="stat-strip" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
              <div><div className="stat-strip-num">98,5<span className="unit">%</span></div><div className="stat-strip-label">OTIF contratual mínimo</div></div>
              <div><div className="stat-strip-num">15<span className="unit">s</span></div><div className="stat-strip-label">Atualização de posição</div></div>
              <div><div className="stat-strip-num">820<span className="unit">+</span></div><div className="stat-strip-label">Veículos na frota</div></div>
              <div><div className="stat-strip-num">27</div><div className="stat-strip-label">UFs atendidas</div></div>
            </div>
          </div>
        </div>
      </section>

      <section id="malha">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Modalidades de distribuição</div>
            <h2>Cobertura escalonada do nacional ao porta-a-porta urbano.</h2>
          </div>

          <div className="grid-3">
            <div className="card reveal" style={{ textAlign: 'left' }}>
              <div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 2v20M2 12h20" /></svg></div>
              <h3>Longa distância & cross-docking</h3>
              <ul className="card-bullets">
                <li>Cavalos mecânicos Scania R450 e Volvo FH em corredores nacionais</li>
                <li>Comboios noturnos entre hubs para reduzir lead time</li>
                <li>Cross-docking: carga entra e sai no mesmo hub em até 6h</li>
              </ul>
            </div>
            <div className="card reveal" style={{ textAlign: 'left' }}>
              <div className="card-icon cyan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="6" cy="18" r="2" /><circle cx="18" cy="18" r="2" /><path d="M2 18V8a1 1 0 0 1 1-1h11v11M14 9h4l4 4v5h-2" /></svg></div>
              <h3>Distribuição regional & B2B</h3>
              <ul className="card-bullets">
                <li>Trucks 8t e 14t para capilaridade dentro de cada região</li>
                <li>Janelas de entrega B2B respeitadas com SLA contratual</li>
                <li>Madrugada B2B: reabastecimento de varejo antes da abertura</li>
              </ul>
            </div>
            <div className="card reveal" style={{ textAlign: 'left' }}>
              <div className="card-icon" style={{ background: 'rgba(255,107,26,.1)', color: 'var(--laranja)' }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="12" cy="13" r="4" /></svg></div>
              <h3>Last mile urbano & same-day</h3>
              <ul className="card-bullets">
                <li>VUC 3t e vans elétricas em grandes centros, janelas de 2h</li>
                <li>Same-day SP/RJ/BH com cut-off 11h para D2C premium</li>
                <li>Entrega escolhida pelo destinatário, foto de comprovação</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="container">
          <div className="split">
            <div className="reveal">
              <div className="eyebrow">Frota Navor</div>
              <h2 style={{ fontSize: 'clamp(28px,3.5vw,40px)', marginBottom: 18 }}>Frota dedicada, padronizada, monitorada.</h2>
              <p style={{ fontSize: 16, color: 'var(--cinza-med)', marginBottom: 8 }}>Não terceirizamos transporte com motoristas autônomos não rastreáveis. Cada veículo é Navor ou parceiro Navor Ready com telemetria, padronização visual e treinamento.</p>

              <div style={{ marginTop: 24 }}>
                <div className="feature-row"><div className="feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg></div><div><h4>Telemetria de bordo</h4><p>GPS, acelerômetro, condução defensiva monitorada. Score por motorista, plano de treinamento.</p></div></div>
                <div className="feature-row"><div className="feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg></div><div><h4>Câmeras de cabine</h4><p>Câmera frontal e do motorista (com privacidade legal). Em caso de incidente, vídeo é preservado.</p></div></div>
                <div className="feature-row"><div className="feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg></div><div><h4>Lacre serializado</h4><p>Cada carga é lacrada com selo numerado. Conferência automática no destino via QR code.</p></div></div>
                <div className="feature-row"><div className="feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg></div><div><h4>Manutenção preventiva</h4><p>Plano semanal de inspeção, troca de óleo monitorada por sensor, alerta de pneu antes da falha.</p></div></div>
                <div className="feature-row"><div className="feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg></div><div><h4>Programa Volante Igual</h4><p>14% de motoristas mulheres na frota (média do setor: 1,8%). Bonificação por segurança no volante.</p></div></div>
              </div>
            </div>

            <div className="reveal">
              <div className="stat-strip" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
                <div><div className="stat-strip-num">142</div><div className="stat-strip-label">Cavalos mecânicos · Scania R450, Volvo FH</div></div>
                <div><div className="stat-strip-num">238</div><div className="stat-strip-label">Trucks 8-14t · VW Constellation, Atego</div></div>
                <div><div className="stat-strip-num">312</div><div className="stat-strip-label">VUC 3t · Iveco Daily, Sprinter</div></div>
                <div><div className="stat-strip-num">68</div><div className="stat-strip-label">Vans elétricas · JAC e-JS1, Renault Z.E.</div></div>
                <div><div className="stat-strip-num">52</div><div className="stat-strip-label">Refrigerados · câmara fria 2-8°C</div></div>
                <div><div className="stat-strip-num">12</div><div className="stat-strip-label">Motos last mile · pilot em SP capital</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Roteirização inteligente</div>
            <h2>Algoritmos decidem a melhor rota. Operação executa.</h2>
            <p>Não é "GPS bom". É otimização combinatória, com restrições reais (zona de baixa emissão, horário de carga/descarga, peso/eixo, janela do cliente).</p>
          </div>

          <div className="grid-3">
            <div className="card reveal"><div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M16 12l-4 4-4-4" /></svg></div><h3>Otimização multi-stop</h3><p>Cada rota é calculada considerando 200+ paradas, capacidade do veículo, janelas e restrições urbanas. Redução média de 18% em km rodados.</p></div>
            <div className="card reveal"><div className="card-icon cyan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 3v18h18" /><path d="M7 14l4-4 4 4 5-5" /></svg></div><h3>Reroteamento dinâmico</h3><p>Se há acidente, fechamento de via ou atraso anterior, o sistema recalcula em tempo real e notifica o motorista e o destinatário.</p></div>
            <div className="card reveal"><div className="card-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33" /></svg></div><h3>Janela escolhida pelo cliente</h3><p>Destinatário recebe link e escolhe janela de 2h ou 4h dentro do dia da entrega. Reduz tentativa frustrada em 76%.</p></div>
          </div>
        </div>
      </section>

      <section className="dark">
        <div className="container">
          <div className="section-head center reveal">
            <div className="eyebrow">SLA contratual</div>
            <h2>Não vendemos esperança. Vendemos KPI assinado.</h2>
          </div>
          <div className="reveal" style={{ overflowX: 'auto' }}>
            <table className="comparison">
              <thead><tr><th>Indicador</th><th>Definição</th><th className="navor-col">SLA Navor</th></tr></thead>
              <tbody>
                <tr><td><strong style={{ color: 'var(--branco)' }}>OTIF</strong></td><td>On Time In Full entregas no prazo e completas</td><td className="navor-col"><strong style={{ color: 'var(--laranja)' }}>≥ 98%</strong></td></tr>
                <tr><td><strong style={{ color: 'var(--branco)' }}>OCT</strong></td><td>Order Cycle Time pedido até saída do hub</td><td className="navor-col"><strong style={{ color: 'var(--laranja)' }}>≤ 4h</strong></td></tr>
                <tr><td><strong style={{ color: 'var(--branco)' }}>ODD</strong></td><td>On-time Delivery to Destination</td><td className="navor-col"><strong style={{ color: 'var(--laranja)' }}>≥ 97%</strong></td></tr>
                <tr><td><strong style={{ color: 'var(--branco)' }}>Tentativa frustrada</strong></td><td>Entregas que não foram concluídas na 1ª tentativa</td><td className="navor-col"><strong style={{ color: 'var(--laranja)' }}>≤ 4%</strong></td></tr>
                <tr><td><strong style={{ color: 'var(--branco)' }}>Avaria</strong></td><td>Carga danificada em trânsito</td><td className="navor-col"><strong style={{ color: 'var(--laranja)' }}>≤ 0,12%</strong></td></tr>
                <tr><td><strong style={{ color: 'var(--branco)' }}>Perda</strong></td><td>Carga extraviada ou roubada</td><td className="navor-col"><strong style={{ color: 'var(--laranja)' }}>≤ 0,03%</strong></td></tr>
              </tbody>
            </table>
          </div>
          <p style={{ textAlign: 'center', marginTop: 24, fontSize: 14, color: 'var(--cinza-med)' }}>Em caso de descumprimento sustentado, há <strong style={{ color: 'var(--laranja)' }}>bonificação automática ao cliente</strong> conforme tabela contratual.</p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="page-cta reveal">
            <div>
              <h3>Quer simular a malha de distribuição ideal para sua operação?</h3>
              <p>Em uma reunião de 1h, mostramos quanto seu lead time e custo por pedido podem mudar.</p>
            </div>
            <Link href="/contato" className="btn btn-primary btn-lg">Agendar simulação <span className="btn-arrow">→</span></Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
