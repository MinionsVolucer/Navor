'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function TrackingSection() {
  const router = useRouter();

  const onSubmit = (e) => {
    e.preventDefault();
    router.push('/rastreamento');
  };

  return (
    <section className="tracking" id="rastreamento">
      <div className="container">
        <div className="tracking-card reveal">
          <div>
            <div className="eyebrow">Rastreamento Navor</div>
            <h2>Acompanhe sua carga em tempo real.</h2>
            <p>Insira o código Navor que você recebeu no e-mail de confirmação ou na integração com seu ERP.</p>
            <form className="tracking-form" onSubmit={onSubmit}>
              <input type="text" className="tracking-input mono" placeholder="NV-2287-4419-XK" aria-label="Código de rastreamento" />
              <button type="submit" className="btn btn-primary">Rastrear <span className="btn-arrow">→</span></button>
            </form>
            <p style={{ fontSize: 13, color: 'var(--cinza-med)', marginTop: 18 }}>
              Você também pode acessar o <Link href="/area-empresarial" style={{ color: 'var(--ciano)' }}>portal empresarial</Link> para visualizar todos os pedidos da sua operação.
            </p>
          </div>
          <div className="tracking-mock">
            <div className="tracking-status"><span className="tracking-id">NV-2287-4419-XK</span><span className="tracking-pill">EM ROTA</span></div>
            <div className="tracking-steps">
              <div className="tracking-step done"><div className="tracking-step-icon">✓</div><div className="tracking-step-content"><div className="tracking-step-title">Pedido criado</div><div className="tracking-step-meta">20/05 · 08:14 · HUB-CAJ-01</div></div></div>
              <div className="tracking-step done"><div className="tracking-step-icon">✓</div><div className="tracking-step-content"><div className="tracking-step-title">Separado e expedido</div><div className="tracking-step-meta">20/05 · 16:42 · NV-1054</div></div></div>
              <div className="tracking-step active"><div className="tracking-step-icon">●</div><div className="tracking-step-content"><div className="tracking-step-title">Em trânsito · ETA 11 min</div><div className="tracking-step-meta">21/05 · 14:21 · ROTA-14</div></div></div>
              <div className="tracking-step"><div className="tracking-step-icon">○</div><div className="tracking-step-content"><div className="tracking-step-title">Entrega prevista</div><div className="tracking-step-meta">21/05 · 14:32 · DESTINO</div></div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
