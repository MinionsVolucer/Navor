import Link from 'next/link';

export default function Header({ active }) {
  return (
    <header id="header">
      <div className="nav-inner">
        <Link href="/" className="logo" aria-label="Navor voltar ao topo">
          <img src="/Imagens/navor-logo.svg" alt="Navor" className="logo-img" />
        </Link>
        <nav aria-label="Principal">
          <ul>
            <li>
              <Link href="/empresa" className={active === 'empresa' ? 'active' : ''}>
                <span className="nav-mob-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h0M9 12h0M9 15h0M15 9h0M15 12h0M15 15h0" strokeLinecap="round"/></svg>
                </span>
                <span className="nav-mob-text">Empresa</span>
              </Link>
            </li>
            <li className="has-dropdown">
              <Link
                href="/servicos"
                className={`nav-servicos-trigger ${active === 'servicos' ? 'active' : ''}`}
              >
                <span className="nav-mob-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/></svg>
                </span>
                <span className="nav-mob-text">Serviços</span>
                <span className="nav-mob-chev" aria-hidden="true">
                  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 5, 6 8, 9 5"/></svg>
                </span>
              </Link>
              <ul className="dropdown-menu">
                <li>
                  <Link href="/servicos">
                    <span className="dropdown-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 8v4l3 2" />
                      </svg>
                    </span>
                    <span className="dropdown-text">
                      <span className="lbl">Resumo</span>
                      <span className="desc">Visão geral dos serviços</span>
                    </span>
                  </Link>
                </li>
                <li>
                  <Link href="/centro-logistico">
                    <span className="dropdown-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="8" width="18" height="13" rx="1" />
                        <path d="M3 8l9-5 9 5" />
                      </svg>
                    </span>
                    <span className="dropdown-text">
                      <span className="lbl">Centro logístico</span>
                      <span className="desc">Hubs estratégicos automatizados</span>
                    </span>
                  </Link>
                </li>
                <li>
                  <Link href="/armazenagem">
                    <span className="dropdown-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="3" width="7" height="7" />
                        <rect x="14" y="3" width="7" height="7" />
                        <rect x="3" y="14" width="7" height="7" />
                        <rect x="14" y="14" width="7" height="7" />
                      </svg>
                    </span>
                    <span className="dropdown-text">
                      <span className="lbl">Armazenagem</span>
                      <span className="desc">Picking inteligente e WMS</span>
                    </span>
                  </Link>
                </li>
                <li>
                  <Link href="/distribuicao">
                    <span className="dropdown-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="6" cy="18" r="2" />
                        <circle cx="18" cy="18" r="2" />
                        <path d="M2 18V8a1 1 0 0 1 1-1h11v11M14 9h4l4 4v5h-2" />
                      </svg>
                    </span>
                    <span className="dropdown-text">
                      <span className="lbl">Distribuição</span>
                      <span className="desc">Last mile e regional</span>
                    </span>
                  </Link>
                </li>
                <li>
                  <Link href="/transporte">
                    <span className="dropdown-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 12h18M3 6h18M3 18h18" />
                      </svg>
                    </span>
                    <span className="dropdown-text">
                      <span className="lbl">Transporte</span>
                      <span className="desc">Frota dedicada multimodal</span>
                    </span>
                  </Link>
                </li>
                <li>
                  <Link href="/fulfillment">
                    <span className="dropdown-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                      </svg>
                    </span>
                    <span className="dropdown-text">
                      <span className="lbl">Fulfillment</span>
                      <span className="desc">B2B, D2C e marketplaces</span>
                    </span>
                  </Link>
                </li>
              </ul>
            </li>
            <li>
              <Link href="/tecnologia" className={active === 'tecnologia' ? 'active' : ''}>
                <span className="nav-mob-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="14" rx="2"/><path d="M8 21h8M12 17v4" strokeLinecap="round"/></svg>
                </span>
                <span className="nav-mob-text">Tecnologia</span>
              </Link>
            </li>
            <li>
              <Link href="/cases" className={active === 'cases' ? 'active' : ''}>
                <span className="nav-mob-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" strokeLinejoin="round"/></svg>
                </span>
                <span className="nav-mob-text">Cases</span>
              </Link>
            </li>
            <li>
              <Link href="/rastreamento" className={active === 'rastreamento' ? 'active' : ''}>
                <span className="nav-mob-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 22s8-7.5 8-13a8 8 0 1 0-16 0c0 5.5 8 13 8 13z"/><circle cx="12" cy="9" r="2.5"/></svg>
                </span>
                <span className="nav-mob-text">Rastrear</span>
              </Link>
            </li>
            <li>
              <Link href="/contato" className={active === 'contato' ? 'active' : ''}>
                <span className="nav-mob-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3 5.18 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.72 12.8 12.8 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L9.09 10.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.8 12.8 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" strokeLinejoin="round"/></svg>
                </span>
                <span className="nav-mob-text">Contato</span>
              </Link>
            </li>
            <li className="nav-mobile-footer" aria-hidden="false">
              <div className="nav-mobile-divider" aria-hidden="true"></div>
              <Link href="/contato" className="btn btn-primary nav-mobile-cta">
                Falar com vendas <span className="btn-arrow">→</span>
              </Link>
              <Link href="/area-empresarial" className="btn btn-ghost nav-mobile-cta">
                Área empresarial
              </Link>
              <div className="nav-mobile-contact">
                <a href="mailto:contato@navor.com.br">contato@navor.com.br</a>
                <a href="tel:+551130000000">+55 11 3000-0000</a>
              </div>
            </li>
          </ul>
        </nav>
        <div className="nav-actions">
          <Link href="/area-empresarial" className="btn btn-ghost btn-sm">
            Área empresarial
          </Link>
          <Link href="/contato" className="btn btn-primary btn-sm">
            Falar com vendas
          </Link>
          <button className="mobile-toggle" aria-label="Abrir menu">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
