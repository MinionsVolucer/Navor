'use client';

export default function ContatoForm() {
  const onSubmit = (e) => {
    e.preventDefault();
    alert('Recebemos! Nossa squad comercial entrará em contato em até 4h úteis.');
  };

  return (
    <div style={{ background: 'var(--grafite-2)', border: '1px solid rgba(255,255,255,.06)', borderRadius: 24, padding: 40 }}>
      <h2 style={{ fontSize: 24, marginBottom: 8 }}>Solicite uma análise</h2>
      <p style={{ fontSize: 14, color: 'var(--cinza-med)', marginBottom: 28 }}>Resposta garantida em até 4 horas úteis. Análise inicial sem custo.</p>
      <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <div className="login-form-field"><label>Nome*</label><input type="text" required placeholder="Seu nome completo" /></div>
          <div className="login-form-field"><label>Cargo*</label><input type="text" required placeholder="Diretor de Operações, etc." /></div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <div className="login-form-field"><label>E-mail corporativo*</label><input type="email" required placeholder="nome@empresa.com.br" /></div>
          <div className="login-form-field"><label>Telefone</label><input type="tel" placeholder="+55 11 90000-0000" /></div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <div className="login-form-field"><label>Empresa*</label><input type="text" required placeholder="Nome da empresa" /></div>
          <div className="login-form-field"><label>CNPJ</label><input type="text" placeholder="00.000.000/0000-00" /></div>
        </div>
        <div className="login-form-field">
          <label>Volume mensal estimado*</label>
          <select required defaultValue="" style={{ fontFamily: 'inherit', fontSize: 15, padding: '14px 16px', background: 'var(--grafite)', border: '1px solid rgba(255,255,255,.08)', borderRadius: 12, color: 'var(--branco)' }}>
            <option value="">Selecione</option>
            <option>Até 5.000 pedidos</option>
            <option>5.000 a 30.000</option>
            <option>30.000 a 100.000</option>
            <option>Acima de 100.000</option>
            <option>Indústria pesada (B2B)</option>
          </select>
        </div>
        <div className="login-form-field">
          <label>Vertical / setor*</label>
          <select required defaultValue="" style={{ fontFamily: 'inherit', fontSize: 15, padding: '14px 16px', background: 'var(--grafite)', border: '1px solid rgba(255,255,255,.08)', borderRadius: 12, color: 'var(--branco)' }}>
            <option value="">Selecione</option>
            <option>E-commerce / D2C</option>
            <option>Indústria farma</option>
            <option>Indústria pesada</option>
            <option>Alimentos & bebidas</option>
            <option>Fashion premium</option>
            <option>Marketplace</option>
            <option>Importação / distribuição</option>
            <option>Outro</option>
          </select>
        </div>
        <div className="login-form-field"><label>Conte um pouco sobre seu desafio</label><textarea rows="4" placeholder="Ex: temos OTIF abaixo de 90% em SP capital e queremos migrar de operador..."></textarea></div>
        <button type="submit" style={{ marginTop: 8, background: 'var(--laranja)', color: 'var(--branco)', fontWeight: 700, padding: 14, borderRadius: 12, fontFamily: 'Sora,sans-serif', fontSize: 15 }}>Enviar solicitação →</button>
        <div style={{ fontSize: 11, color: 'var(--cinza-med)', textAlign: 'center' }}>Seus dados estão protegidos pela LGPD. Não compartilhamos com terceiros.</div>
      </form>
    </div>
  );
}
