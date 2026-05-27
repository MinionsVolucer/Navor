import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="logo">
              <img src="/Imagens/navor-logo.svg" alt="Navor" className="logo-img" width="170" height="36" />
            </Link>
            <p>Operador logístico tecnológico premium. Inteligência operacional para empresas que não podem falhar.</p>
            <div className="social-list">
              <a href="#" className="social-icon" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3H5C3.9 3 3 3.9 3 5v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM8.3 18.3H5.7V9.7h2.7v8.6zM7 8.6c-.9 0-1.6-.7-1.6-1.6S6.1 5.4 7 5.4s1.6.7 1.6 1.6S7.9 8.6 7 8.6zM18.3 18.3h-2.7v-4.2c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2v4.3h-2.7V9.7h2.6v1.2c.4-.7 1.3-1.4 2.6-1.4 2.8 0 3.3 1.8 3.3 4.2v4.6z" />
                </svg>
              </a>
              <a href="#" className="social-icon" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>
              <a href="#" className="social-icon" aria-label="YouTube">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21.6 7.2c-.2-1-1-1.8-2-2C17.7 5 12 5 12 5s-5.7 0-7.6.2c-1 .2-1.8 1-2 2C2.2 9.2 2.2 12 2.2 12s0 2.8.2 4.8c.2 1 1 1.8 2 2 1.9.2 7.6.2 7.6.2s5.7 0 7.6-.2c1-.2 1.8-1 2-2 .2-2 .2-4.8.2-4.8s0-2.8-.2-4.8zM10 15.5v-7l6 3.5-6 3.5z" />
                </svg>
              </a>
            </div>
          </div>
          <div className="footer-col">
            <h3>Serviços</h3>
            <ul>
              <li><Link href="/centro-logistico">Centro logístico</Link></li>
              <li><Link href="/armazenagem">Armazenagem</Link></li>
              <li><Link href="/distribuicao">Distribuição</Link></li>
              <li><Link href="/transporte">Transporte</Link></li>
              <li><Link href="/fulfillment">Fulfillment</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Plataforma</h3>
            <ul>
              <li><Link href="/tecnologia">Navor OS</Link></li>
              <li><Link href="/tecnologia#api">API & Documentação</Link></li>
              <li><Link href="/tecnologia#integracoes">Integrações</Link></li>
              <li><Link href="/area-empresarial">Portal cliente</Link></li>
              <li><Link href="/rastreamento">Rastreamento</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Empresa</h3>
            <ul>
              <li><Link href="/empresa">Sobre a Navor</Link></li>
              <li><Link href="/empresa#lideranca">Liderança</Link></li>
              <li><Link href="/empresa#carreiras">Carreiras</Link></li>
              <li><Link href="/cases">Cases</Link></li>
              <li><Link href="/empresa#esg">ESG</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Contato</h3>
            <ul>
              <li><a href="mailto:contato@navor.com.br">contato@navor.com.br</a></li>
              <li><a href="tel:+551130000000">+55 11 3000-0000</a></li>
              <li><Link href="/contato">Cajamar/SP · HQ</Link></li>
              <li><Link href="/contato">Suporte 24/7</Link></li>
              <li><Link href="/contato">Imprensa</Link></li>
            </ul>
          </div>
        </div>
        <nav className="footer-legal" aria-label="Links institucionais">
          <Link href="/sobre-nos">Sobre Nós</Link>
          <span aria-hidden="true">·</span>
          <Link href="/politica-de-privacidade">Política de Privacidade</Link>
          <span aria-hidden="true">·</span>
          <Link href="/politica-de-cookies">Política de Cookies</Link>
          <span aria-hidden="true">·</span>
          <Link href="/termos-de-uso">Termos de Uso</Link>
          <span aria-hidden="true">·</span>
          <Link href="/termos-de-servico">Termos de Serviço</Link>
        </nav>
        <div className="footer-bottom">
          <div>© 2026 Navor Logística Inteligente · CNPJ 00.000.000/0001-00</div>
          <div className="footer-cert">
            <span>ISO 9001</span>
            <span>ISO 27001</span>
            <span>GDP</span>
            <span>SASSMAQ</span>
            <span>LGPD</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
