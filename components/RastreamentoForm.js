'use client';

import Link from 'next/link';

export default function RastreamentoForm() {
  const onSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="tracking-card reveal">
      <div>
        <h2 style={{ marginBottom: 14 }}>Insira o código de rastreamento</h2>
        <p style={{ marginBottom: 24, color: 'var(--cinza-med)' }}>
          O código tem 13 caracteres e começa com <span className="mono" style={{ color: 'var(--ciano)' }}>NV-</span>. Exemplo: <span className="mono" style={{ color: 'var(--branco)' }}>NV-2287-4419-XK</span>.
        </p>
        <form className="tracking-form" onSubmit={onSubmit}>
          <input type="text" className="tracking-input mono" placeholder="NV-XXXX-XXXX-XX" aria-label="Código de rastreamento" />
          <button type="submit" className="btn btn-primary">Rastrear <span className="btn-arrow">→</span></button>
        </form>
        <div style={{ marginTop: 32, padding: 18, background: 'rgba(0,194,255,.05)', border: '1px solid rgba(0,194,255,.15)', borderRadius: 12 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ciano)', marginBottom: 6 }}>⚡ Já é cliente empresarial?</div>
          <div style={{ fontSize: 14, color: 'var(--cinza-claro)' }}>
            Acesse a <Link href="/area-empresarial" style={{ color: 'var(--ciano)' }}>área empresarial</Link> e veja todos os pedidos da sua operação em uma única tela.
          </div>
        </div>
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
  );
}
