import Link from 'next/link';

export default function Header({ active }) {
  return (
    <header id="header">
      <div className="nav-inner">
        <Link href="/" className="logo" aria-label="Navor voltar ao topo">
          <svg className="logo-mark" viewBox="0 0 64 64" aria-hidden="true">
            <rect width="64" height="64" rx="10" fill="#0F2A52" />
            <path d="M14 50V14h7l22 25V14h7v36h-7L21 25v25z" className="n-mark" />
          </svg>
          NAVOR
        </Link>
        <nav aria-label="Principal">
          <ul>
            <li>
              <Link href="/empresa" className={active === 'empresa' ? 'active' : ''}>
                Empresa
              </Link>
            </li>
            <li className="has-dropdown">
              <Link href="/servicos" className={active === 'servicos' ? 'active' : ''}>
                Serviços ▾
              </Link>
              <ul className="dropdown-menu">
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
                Tecnologia
              </Link>
            </li>
            <li>
              <Link href="/cases" className={active === 'cases' ? 'active' : ''}>
                Cases
              </Link>
            </li>
            <li>
              <Link href="/rastreamento" className={active === 'rastreamento' ? 'active' : ''}>
                Rastrear
              </Link>
            </li>
            <li>
              <Link href="/contato" className={active === 'contato' ? 'active' : ''}>
                Contato
              </Link>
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
