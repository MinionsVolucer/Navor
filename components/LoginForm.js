'use client';

export default function LoginForm() {
  const onSubmit = (e) => {
    e.preventDefault();
    alert('Portal demonstrativo. Em produção, autenticação SSO/SAML é obrigatória para clientes enterprise.');
  };

  return (
    <form className="login-form" onSubmit={onSubmit}>
      <div className="login-form-field">
        <label>E-mail corporativo</label>
        <input type="email" placeholder="nome@empresa.com.br" required />
      </div>
      <div className="login-form-field">
        <label>Senha</label>
        <input type="password" placeholder="••••••••••••" required />
      </div>
      <div className="login-form-row">
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--cinza-claro)' }}>
          <input type="checkbox" /> Lembrar-me
        </label>
        <a href="#">Esqueci a senha</a>
      </div>
      <button type="submit">Entrar →</button>

      <div className="login-divider">OU CONTINUE COM</div>
      <button type="button" className="sso-btn">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 5v14M5 12h14" /></svg> SSO SAML 2.0 / Okta / Azure AD
        </span>
      </button>
    </form>
  );
}
