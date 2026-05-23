'use client';

import CustomSelect from './CustomSelect';

export default function ContatoForm() {
  const onSubmit = (e) => {
    e.preventDefault();
    alert('Recebemos! Nossa squad comercial entrará em contato em até 4h úteis.');
  };

  return (
    <div style={{ background: 'var(--grafite-2)', border: '1px solid rgba(0,0,0,.5)', borderRadius: 24, padding: 40 }}>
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
          <CustomSelect
            name="volume"
            required
            placeholder="Selecione"
            options={[
              'Até 5.000 pedidos',
              '5.000 a 30.000',
              '30.000 a 100.000',
              'Acima de 100.000',
              'Indústria pesada (B2B)',
            ]}
          />
        </div>
        <div className="login-form-field">
          <label>Vertical / setor*</label>
          <CustomSelect
            name="vertical"
            required
            placeholder="Selecione"
            options={[
              'E-commerce / D2C',
              'Indústria farma',
              'Indústria pesada',
              'Alimentos & bebidas',
              'Fashion premium',
              'Marketplace',
              'Importação / distribuição',
              'Outro',
            ]}
          />
        </div>
        <div className="login-form-field"><label>Conte um pouco sobre seu desafio</label><textarea rows="4" placeholder="Ex: temos OTIF abaixo de 90% em SP capital e queremos migrar de operador..."></textarea></div>
        <button type="submit" style={{ marginTop: 8, background: 'var(--laranja)', color: 'var(--branco)', fontWeight: 700, padding: 14, borderRadius: 12, fontFamily: 'Sora,sans-serif', fontSize: 15 }}>Enviar solicitação →</button>
        <div style={{ fontSize: 11, color: 'var(--cinza-med)', textAlign: 'center' }}>Seus dados estão protegidos pela LGPD. Não compartilhamos com terceiros.</div>
      </form>
    </div>
  );
}
