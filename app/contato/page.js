import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContatoForm from '@/components/ContatoForm';

export const metadata = {
  title: 'Contato Navor',
  description: 'Fale com a Navor. Vendas, suporte, imprensa, parcerias. HQ em Cajamar/SP e atendimento em todo o Brasil.',
};

export default function Page() {
  return (
    <>
      <Header active="contato" />

      <section className="page-hero hero-contato">
        <div className="grid-bg"></div>
        <div className="container">
          <div className="page-hero-inner">
            <div className="breadcrumbs"><Link href="/">início</Link><span>/</span><span>contato</span></div>
            <div className="eyebrow">Fale com a Navor</div>
            <h1>Vamos <span className="text-grad">conversar.</span></h1>
            <p className="lead">Responda algumas perguntas e nossa squad comercial entra em contato em até 4 horas úteis com uma análise inicial da sua operação.</p>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 40 }}>
        <div className="container">
          <div className="split right-narrow">
            <div className="reveal">
              <ContatoForm />
            </div>

            <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div className="card" style={{ padding: 24 }}>
                <div className="card-icon" style={{ width: 40, height: 40, marginBottom: 14 }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                </div>
                <h3 style={{ fontSize: 16, marginBottom: 6 }}>Vendas B2B</h3>
                <p style={{ fontSize: 13, marginBottom: 10 }}>Comercial enterprise, propostas comerciais e RFPs.</p>
                <a href="mailto:vendas@navor.com.br" style={{ color: 'var(--ciano)', fontSize: 14, fontWeight: 600 }}>vendas@navor.com.br</a><br />
                <a href="tel:+551130000000" style={{ color: 'var(--branco)', fontSize: 14, fontFamily: 'JetBrains Mono,monospace' }}>+55 11 3000-0000</a>
              </div>

              <div className="card" style={{ padding: 24 }}>
                <div className="card-icon cyan" style={{ width: 40, height: 40, marginBottom: 14 }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="3" /></svg>
                </div>
                <h3 style={{ fontSize: 16, marginBottom: 6 }}>Suporte 24/7</h3>
                <p style={{ fontSize: 13, marginBottom: 10 }}>Clientes ativos. Para questões operacionais urgentes.</p>
                <a href="mailto:suporte@navor.com.br" style={{ color: 'var(--ciano)', fontSize: 14, fontWeight: 600 }}>suporte@navor.com.br</a><br />
                <a href="tel:+0800123456" style={{ color: 'var(--branco)', fontSize: 14, fontFamily: 'JetBrains Mono,monospace' }}>0800-123-456</a>
              </div>

              <div className="card" style={{ padding: 24 }}>
                <div className="card-icon green" style={{ width: 40, height: 40, marginBottom: 14 }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>
                </div>
                <h3 style={{ fontSize: 16, marginBottom: 6 }}>Imprensa</h3>
                <p style={{ fontSize: 13, marginBottom: 10 }}>Releases, entrevistas e mídia.</p>
                <a href="mailto:imprensa@navor.com.br" style={{ color: 'var(--ciano)', fontSize: 14, fontWeight: 600 }}>imprensa@navor.com.br</a>
              </div>

              <div className="card" style={{ padding: 24 }}>
                <div className="card-icon" style={{ width: 40, height: 40, marginBottom: 14 }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10 15 15 0 0 1 4-10z" /></svg>
                </div>
                <h3 style={{ fontSize: 16, marginBottom: 6 }}>Carreiras</h3>
                <p style={{ fontSize: 13, marginBottom: 10 }}>52 vagas abertas. Tech, operação e comercial.</p>
                <a href="mailto:carreiras@navor.com.br" style={{ color: 'var(--ciano)', fontSize: 14, fontWeight: 600 }}>carreiras@navor.com.br</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Onde estamos</div>
            <h2>Sede em Cajamar/SP, hubs em todo o Brasil.</h2>
            <p>HQ administrativa e centro operacional flagship. Visitas técnicas por agendamento.</p>
          </div>

          <div className="grid-2">
            <div className="card reveal" style={{ padding: 32 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
                <span className="pill orange">SEDE · SP</span>
              </div>
              <h3 style={{ fontSize: 20, marginBottom: 12 }}>HQ Cajamar Hub Flagship</h3>
              <p style={{ fontSize: 14, color: 'var(--cinza-claro)', marginBottom: 18, lineHeight: 1.8 }}>
                Rodovia Anhanguera, km 35,5 · Galpão 01<br />
                Cajamar/SP · CEP 07750-000<br />
                <span className="mono" style={{ color: 'var(--cinza-med)' }}>CNPJ: 00.000.000/0001-00</span>
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a href="#" className="btn btn-ghost btn-sm">Ver no Maps</a>
                <a href="#" className="btn btn-ghost btn-sm">Agendar visita</a>
              </div>
            </div>

            <div className="card reveal" style={{ padding: 32 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
                <span className="pill">ESCRITÓRIO COMERCIAL · SP</span>
              </div>
              <h3 style={{ fontSize: 20, marginBottom: 12 }}>Faria Lima Comercial Enterprise</h3>
              <p style={{ fontSize: 14, color: 'var(--cinza-claro)', marginBottom: 18, lineHeight: 1.8 }}>
                Av. Brigadeiro Faria Lima, 4500 · 18º andar<br />
                Itaim Bibi · São Paulo/SP · CEP 04538-132<br />
                <span className="mono" style={{ color: 'var(--cinza-med)' }}>+55 11 3000-0000</span>
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a href="#" className="btn btn-ghost btn-sm">Ver no Maps</a>
                <a href="#" className="btn btn-ghost btn-sm">Agendar reunião</a>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 32, padding: 32, background: 'var(--grafite-2)', border: '1px solid rgba(255,255,255,.05)', borderRadius: 20 }}>
            <h4 style={{ marginBottom: 14, fontSize: 16 }}>Outros hubs operacionais</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 14, fontFamily: 'JetBrains Mono,monospace', fontSize: 12, color: 'var(--cinza-claro)' }}>
              <div>• Duque de Caxias/RJ</div>
              <div>• Contagem/MG</div>
              <div>• Curitiba/PR</div>
              <div>• Canoas/RS</div>
              <div>• Itajaí/SC</div>
              <div>• Simões Filho/BA</div>
              <div>• Jaboatão/PE</div>
              <div>• Maracanaú/CE</div>
              <div>• Ceilândia/DF</div>
              <div>• Manaus/AM</div>
              <div>• Embu das Artes/SP</div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="page-cta reveal">
            <div>
              <h3>Já é cliente Navor?</h3>
              <p>Acesse a área empresarial para abrir tickets, ver dashboards, exportar relatórios e gerenciar sua operação.</p>
            </div>
            <Link href="/area-empresarial" className="btn btn-primary btn-lg">Acessar portal <span className="btn-arrow">→</span></Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
