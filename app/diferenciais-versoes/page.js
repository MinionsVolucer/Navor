'use client';

import { useEffect, useRef, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const PILLARS = [
  {
    num: '01',
    label: 'TECNOLOGIA',
    title: 'Plataforma proprietária',
    text: 'WMS, TMS, OMS e BI unificados. APIs RESTful, webhooks e SDKs oficiais em Node.js e Python.',
  },
  {
    num: '02',
    label: 'VISIBILIDADE',
    title: 'Rastreamento em 15s',
    text: 'Telemetria contínua e ETA dinâmico recalculado por trânsito e clima, com tracking white-label.',
  },
  {
    num: '03',
    label: 'AUTOMAÇÃO',
    title: 'Armazém automatizado',
    text: 'Picking por luz e voz, AGVs em hubs flagship, sorter automático e drones de inventário.',
  },
  {
    num: '04',
    label: 'OPERAÇÃO 24/7',
    title: 'Torre de controle',
    text: 'Equipe própria monitorando exceções, com SLA de resposta a anomalias em menos de 5 minutos.',
  },
  {
    num: '05',
    label: 'EFICIÊNCIA',
    title: '8 KPIs contratuais',
    text: 'OTIF, OCT, ODD, acurácia, custo por pedido, lead time, reverso e NPS reportados mensalmente.',
  },
  {
    num: '06',
    label: 'CUSTOMIZAÇÃO',
    title: 'Squad por vertical',
    text: 'Time dedicado para farma, alimentos, eletrônicos, fashion e D2C com onboarding em 60 dias.',
  },
];

const ICONS = [
  <svg key="i1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M8 21h8M12 18v3" /></svg>,
  <svg key="i2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" /></svg>,
  <svg key="i3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 7h18v10H3z" /><path d="M7 7V4h10v3M7 17v3h10v-3" /></svg>,
  <svg key="i4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>,
  <svg key="i5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 21V8M9 21V4M15 21v-9M21 21v-6" /></svg>,
  <svg key="i6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="9" cy="8" r="3" /><circle cx="17" cy="10" r="2" /><path d="M3 20a6 6 0 0 1 12 0M14 20a4 4 0 0 1 8 0" /></svg>,
];

function VersionMeta({ tag, name, desc }) {
  return (
    <div className="dv-version-meta">
      <span className="dv-version-tag">{tag}</span>
      <h3 className="dv-version-name">{name}</h3>
      <p className="dv-version-desc">{desc}</p>
    </div>
  );
}

function SectionHead() {
  return (
    <div className="dv-section-head">
      <div className="eyebrow">Diferenciais Navor</div>
      <h2>6 pilares que sustentam uma operação premium.</h2>
      <p>Tecnologia, visibilidade e automação para transformar sua logística em uma vantagem competitiva.</p>
    </div>
  );
}

/* ============================================================
   V1 — BENTO GRID (mosaico assimétrico de 6 cards)
   ============================================================ */
function V1() {
  return (
    <section className="dv-section">
      <div className="container">
        <VersionMeta tag="V1" name="Bento Grid (mosaico assimétrico)" desc="6 cards em tamanhos variados formando um mosaico. Entrada: cards aparecem em cascata com scale. Idle: hover faz scale + glow laranja na borda." />
        <SectionHead />
        <div className="dv1-bento reveal">
          {PILLARS.map((p, i) => (
            <article key={i} className={`dv1-card dv1-card-${i + 1}`} style={{ '--i': i }}>
              <div className="dv1-card-icon">{ICONS[i]}</div>
              <div className="dv1-card-num">{p.num}</div>
              <div className="dv1-card-label">{p.label}</div>
              <h4>{p.title}</h4>
              <p>{p.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   V2 — STEPPER HORIZONTAL (timeline com 6 nodes numerados)
   ============================================================ */
function V2() {
  return (
    <section className="dv-section">
      <div className="container">
        <VersionMeta tag="V2" name="Stepper Horizontal (timeline)" desc="Linha do tempo horizontal com 6 nodes numerados. Entrada: a linha cresce da esquerda e os nodes aparecem em sequência. Idle: cada node pulsa um por vez." />
        <SectionHead />
        <div className="dv2-stepper reveal">
          <div className="dv2-rail" aria-hidden />
          <div className="dv2-nodes">
            {PILLARS.map((p, i) => (
              <div key={i} className="dv2-node" style={{ '--i': i }}>
                <div className="dv2-node-top">
                  <div className="dv2-node-label">{p.label}</div>
                  <h4 className="dv2-node-title">{p.title}</h4>
                </div>
                <div className="dv2-node-marker"><span>{p.num}</span></div>
                <p className="dv2-node-text">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   V3 — ACCORDION VERTICAL (1 expandido por vez)
   ============================================================ */
function V3() {
  const [open, setOpen] = useState(0);
  return (
    <section className="dv-section">
      <div className="container">
        <VersionMeta tag="V3" name="Accordion vertical" desc="Lista vertical onde só um pilar fica aberto. Entrada: items deslizam de baixo com stagger. Idle/interação: clique troca o aberto, barra lateral laranja desliza." />
        <SectionHead />
        <div className="dv3-accordion reveal">
          {PILLARS.map((p, i) => (
            <button
              key={i}
              type="button"
              className={`dv3-item ${open === i ? 'open' : ''}`}
              style={{ '--i': i }}
              onClick={() => setOpen(open === i ? -1 : i)}
              aria-expanded={open === i}
            >
              <div className="dv3-item-head">
                <span className="dv3-item-num">{p.num}</span>
                <span className="dv3-item-label">{p.label}</span>
                <span className="dv3-item-title">{p.title}</span>
                <span className="dv3-item-plus" aria-hidden>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
                </span>
              </div>
              <div className="dv3-item-body">
                <p>{p.text}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   V4 — SPLIT com sticky nav (esquerda navega, direita mostra)
   ============================================================ */
function V4() {
  const [active, setActive] = useState(0);
  return (
    <section className="dv-section">
      <div className="container">
        <VersionMeta tag="V4" name="Split nav + Detail" desc="Esquerda: lista numerada vertical. Direita: card grande do pilar ativo (hover ou click troca). Entrada: split entra de lados opostos. Idle: progress no item ativo." />
        <SectionHead />
        <div className="dv4-split reveal">
          <ul className="dv4-nav">
            {PILLARS.map((p, i) => (
              <li key={i}>
                <button
                  type="button"
                  className={`dv4-nav-item ${active === i ? 'active' : ''}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                >
                  <span className="dv4-nav-num">{p.num}</span>
                  <span className="dv4-nav-label">{p.label}</span>
                  <span className="dv4-nav-arrow" aria-hidden>→</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="dv4-detail" key={active}>
            <div className="dv4-detail-icon">{ICONS[active]}</div>
            <div className="dv4-detail-meta">
              <span className="dv4-detail-num">{PILLARS[active].num}</span>
              <span className="dv4-detail-label">{PILLARS[active].label}</span>
            </div>
            <h4>{PILLARS[active].title}</h4>
            <p>{PILLARS[active].text}</p>
            <div className="dv4-detail-progress">
              {PILLARS.map((_, i) => (
                <span key={i} className={`dv4-dot ${i === active ? 'active' : ''}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   V5 — COLUMN EXPAND GALLERY (6 colunas que crescem no hover)
   ============================================================ */
function V5() {
  return (
    <section className="dv-section">
      <div className="container">
        <VersionMeta tag="V5" name="Column Expand Gallery" desc="6 colunas verticais com imagem de fundo. Ao hover, a coluna se expande e mostra a descrição. Entrada: colunas crescem em altura. Idle: a primeira já vem aberta." />
        <SectionHead />
        <div className="dv5-columns reveal">
          {PILLARS.map((p, i) => (
            <div key={i} className={`dv5-col dv5-col-${i + 1}`} style={{ '--i': i }} tabIndex={0}>
              <div className="dv5-col-inner">
                <div className="dv5-col-num">{p.num}</div>
                <div className="dv5-col-vertical">{p.label}</div>
                <div className="dv5-col-body">
                  <h4>{p.title}</h4>
                  <p>{p.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   V6 — STAT CARDS GRANDES (3×2 com ícones grandes + flip-in)
   ============================================================ */
function V6() {
  return (
    <section className="dv-section">
      <div className="container">
        <VersionMeta tag="V6" name="Stat Cards 3×2 com ícones grandes" desc="Grid 3×2 com cards quadrados, ícone SVG enorme, número e descrição. Entrada: cards fazem flip-in 3D com stagger. Idle: hover faz ícone girar e o card flutuar." />
        <SectionHead />
        <div className="dv6-grid reveal">
          {PILLARS.map((p, i) => (
            <article key={i} className="dv6-card" style={{ '--i': i }}>
              <div className="dv6-card-top">
                <div className="dv6-card-icon">{ICONS[i]}</div>
                <div className="dv6-card-num">{p.num}</div>
              </div>
              <div className="dv6-card-label">{p.label}</div>
              <h4>{p.title}</h4>
              <p>{p.text}</p>
              <div className="dv6-card-corner" aria-hidden />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function DiferenciaisVersoesPage() {
  return (
    <>
      <Header />
      <section className="page-hero dv-hero">
        <div className="container">
          <div className="eyebrow">Preview · 6 layouts</div>
          <h1>Diferenciais Navor — 6 seções diferentes</h1>
          <p className="lead">Cada versão abaixo é um layout estrutural distinto da seção (não a mesma com animação trocada). Role pra comparar e me diga qual aplicar na home.</p>
        </div>
      </section>
      <V1 />
      <V2 />
      <V3 />
      <V4 />
      <V5 />
      <V6 />
      <Footer />
    </>
  );
}
