import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContatoForm from '@/components/ContatoForm';

import { buildPageMetadata } from '@/shared/seo/metadata';

export const metadata = buildPageMetadata({
  title: 'Contato',
  description: 'Fale com a Navor. Vendas, suporte, imprensa, parcerias. HQ em Cajamar/SP e atendimento em todo o Brasil.',
  path: '/contato',
});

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
              <div className="card" style={{ padding: 24, textAlign: 'left' }}>
                <div className="card-icon" style={{ width: 40, height: 40, marginBottom: 14 }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                </div>
                <h3 style={{ fontSize: 16, marginBottom: 6 }}>Canais diretos</h3>
                <ul className="card-bullets" style={{ marginBottom: 0 }}>
                  <li><strong>Vendas B2B</strong> — <a href="mailto:vendas@navor.com.br" style={{ color: 'var(--ciano)', fontWeight: 600 }}>vendas@navor.com.br</a> · <span className="mono" style={{ color: 'var(--branco)' }}>+55 11 3000-0000</span></li>
                  <li><strong>Suporte 24/7</strong> — <a href="mailto:suporte@navor.com.br" style={{ color: 'var(--ciano)', fontWeight: 600 }}>suporte@navor.com.br</a> · <span className="mono" style={{ color: 'var(--branco)' }}>0800-123-456</span></li>
                  <li><strong>Imprensa</strong> — <a href="mailto:imprensa@navor.com.br" style={{ color: 'var(--ciano)', fontWeight: 600 }}>imprensa@navor.com.br</a></li>
                  <li><strong>Carreiras</strong> — 52 vagas abertas · <a href="mailto:carreiras@navor.com.br" style={{ color: 'var(--ciano)', fontWeight: 600 }}>carreiras@navor.com.br</a></li>
                </ul>
              </div>

              <div className="card" style={{ padding: 24, textAlign: 'left' }}>
                <div className="card-icon cyan" style={{ width: 40, height: 40, marginBottom: 14 }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="3" /></svg>
                </div>
                <h3 style={{ fontSize: 16, marginBottom: 6 }}>Tempo de resposta</h3>
                <p style={{ fontSize: 13, marginBottom: 10 }}>Squad comercial responde em até <strong style={{ color: 'var(--branco)' }}>4 horas úteis</strong>. Suporte ativo 24/7 para clientes em operação.</p>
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
            <div className="card reveal" style={{ padding: 32, textAlign: 'left' }}>
              <span className="pill orange">SEDE · SP</span>
              <h3 style={{ fontSize: 20, marginTop: 18, marginBottom: 12 }}>HQ Cajamar Hub Flagship</h3>
              <ul className="card-bullets">
                <li>Rodovia Anhanguera, km 35,5 · Galpão 01</li>
                <li>Cajamar/SP · CEP 07750-000</li>
                <li><span className="mono" style={{ color: 'var(--cinza-med)' }}>CNPJ: 00.000.000/0001-00</span></li>
              </ul>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 20 }}>
                <a href="#" className="btn btn-ghost btn-sm">Ver no Maps</a>
                <a href="#" className="btn btn-ghost btn-sm">Agendar visita</a>
              </div>
            </div>

            <div className="card reveal" style={{ padding: 32, textAlign: 'left' }}>
              <span className="pill">ESCRITÓRIO COMERCIAL · SP</span>
              <h3 style={{ fontSize: 20, marginTop: 18, marginBottom: 12 }}>Faria Lima Comercial Enterprise</h3>
              <ul className="card-bullets">
                <li>Av. Brigadeiro Faria Lima, 4500 · 18º andar</li>
                <li>Itaim Bibi · São Paulo/SP · CEP 04538-132</li>
                <li><span className="mono" style={{ color: 'var(--cinza-med)' }}>+55 11 3000-0000</span></li>
              </ul>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 20 }}>
                <a href="#" className="btn btn-ghost btn-sm">Ver no Maps</a>
                <a href="#" className="btn btn-ghost btn-sm">Agendar reunião</a>
              </div>
            </div>
          </div>

          <div className="exec-row reveal" style={{ marginTop: 32 }}>
            <h4>Outros hubs operacionais</h4>
            <ul>
              <li><strong>Sudeste</strong> · Embu das Artes/SP · Duque de Caxias/RJ · Contagem/MG</li>
              <li><strong>Sul</strong> · Curitiba/PR · Canoas/RS · Itajaí/SC</li>
              <li><strong>Nordeste</strong> · Simões Filho/BA · Jaboatão/PE · Maracanaú/CE</li>
              <li><strong>Centro-Oeste & Norte</strong> · Ceilândia/DF · Manaus/AM</li>
            </ul>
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
