'use client';

export default function CtaBanner() {
  const onSubmit = (e) => {
    e.preventDefault();
    alert('Recebemos! Nossa squad comercial entrará em contato em até 4h úteis.');
  };

  return (
    <section id="contato" style={{ paddingTop: 40, paddingBottom: 120 }}>
      <div className="container">
        <div className="cta-banner reveal">
          <div className="cta-banner-inner">
            <div>
              <div className="eyebrow" style={{ color: 'rgba(255,255,255,.85)' }}>Fale com a Navor</div>
              <h2>Pronto para transformar logística em vantagem competitiva?</h2>
              <p>Nossa squad comercial responde em até 4 horas úteis com uma análise inicial baseada no seu volume e malha atual.</p>
              <ul style={{ listStyle: 'none', marginTop: 24, display: 'flex', flexDirection: 'column', gap: 8, fontSize: 14, color: 'rgba(255,255,255,.9)' }}>
                <li>✓ Análise gratuita de malha logística</li>
                <li>✓ Simulação de OTIF e custo por pedido</li>
                <li>✓ Onboarding em 60 dias com squad presencial</li>
              </ul>
            </div>
            <form className="cta-form" onSubmit={onSubmit}>
              <input type="text" placeholder="Seu nome" required />
              <input type="email" placeholder="E-mail corporativo" required />
              <input type="text" placeholder="Empresa" required />
              <select required defaultValue="">
                <option value="">Volume mensal estimado</option>
                <option>Até 5.000 pedidos</option>
                <option>5.000 a 30.000 pedidos</option>
                <option>30.000 a 100.000 pedidos</option>
                <option>Acima de 100.000 pedidos</option>
              </select>
              <button type="submit">Solicitar análise →</button>
              <div className="cta-form-note">Seus dados estão protegidos pela LGPD. Não compartilhamos com terceiros.</div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
