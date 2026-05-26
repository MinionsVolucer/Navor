import Link from 'next/link';
import { siteConfig } from '@/shared/config/site';
import { JsonLd } from '@/shared/seo/JsonLd';
import { buildBreadcrumb, buildWebPage } from '@/shared/seo/schema';

const pageUrl = `${siteConfig.url}/termos-de-uso`;
const pageTitle = 'Termos de Uso';
const pageDescription =
  'Termos de Uso do site institucional da Navor: regras de acesso, condutas permitidas e proibidas, propriedade intelectual, limitação de responsabilidade, foro e demais condições aplicáveis à navegação.';
const lastUpdated = '26 de maio de 2026';

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: `${pageTitle} | ${siteConfig.name}`,
    description: pageDescription,
    url: pageUrl,
    siteName: siteConfig.name,
    locale: siteConfig.ogLocale,
    type: 'website',
    images: [{ url: `${siteConfig.url}${siteConfig.defaultOgImage}`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${pageTitle} | ${siteConfig.name}`,
    description: pageDescription,
    images: [`${siteConfig.url}${siteConfig.defaultOgImage}`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
};

const tocStyle = {
  background: 'rgba(255,255,255,.02)',
  border: '1px solid rgba(255,255,255,.08)',
  borderRadius: 8,
  padding: '20px 24px',
  marginBottom: 48,
  fontSize: 15,
};
const tocListStyle = { paddingLeft: 22, margin: 0, lineHeight: 2, color: 'var(--cinza-med)' };
const tocLinkStyle = { color: 'inherit', textDecoration: 'none' };
const h2Style = { fontSize: 'clamp(24px,3vw,30px)', marginTop: 56, marginBottom: 18, color: 'var(--branco)' };
const noteStyle = {
  background: 'rgba(255,107,26,.08)',
  border: '1px solid rgba(255,107,26,.35)',
  borderRadius: 8,
  padding: '16px 20px',
  marginBottom: 40,
  fontSize: 15,
};

export default function TermosDeUsoPage() {
  const breadcrumb = buildBreadcrumb([
    { name: 'Início', url: '/' },
    { name: pageTitle, url: '/termos-de-uso' },
  ]);

  const webpage = buildWebPage({
    name: pageTitle,
    description: pageDescription,
    url: pageUrl,
    dateModified: '2026-05-26',
  });

  return (
    <>
      <JsonLd data={breadcrumb} />
      <JsonLd data={webpage} />

      <section className="page-hero">
        <div className="grid-bg"></div>
        <div className="container">
          <div className="page-hero-inner">
            <div className="breadcrumbs">
              <Link href="/">início</Link>
              <span>/</span>
              <span>termos de uso</span>
            </div>
            <div className="eyebrow">Institucional</div>
            <h1>Termos de Uso</h1>
            <p className="lead">
              Estes Termos de Uso regulam, de forma vinculante, o acesso, a navegação e o uso do
              site institucional da {siteConfig.legalName} ({siteConfig.url}) e dos demais canais
              digitais por ele referenciados.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="container" style={{ maxWidth: 880 }}>
          <article style={{ fontSize: 17, lineHeight: 1.75, color: 'var(--cinza-claro)' }}>
            <aside role="note" style={noteStyle}>
              <strong style={{ color: 'var(--branco)' }}>Aviso:</strong> Este documento é um modelo
              institucional base. Antes de publicar em produção, recomenda-se revisão por
              profissional jurídico, considerando as particularidades operacionais da Navor, regimes
              setoriais aplicáveis e atualizações legislativas em vigor.
            </aside>

            <nav aria-label="Sumário desta página" style={tocStyle}>
              <strong style={{ color: 'var(--branco)', display: 'block', marginBottom: 12 }}>Sumário</strong>
              <ol style={tocListStyle}>
                <li><a href="#aceitacao" style={tocLinkStyle}>1. Aceitação dos termos</a></li>
                <li><a href="#definicoes" style={tocLinkStyle}>2. Definições</a></li>
                <li><a href="#objeto" style={tocLinkStyle}>3. Objeto do site</a></li>
                <li><a href="#acesso" style={tocLinkStyle}>4. Acesso e disponibilidade</a></li>
                <li><a href="#cadastro" style={tocLinkStyle}>5. Cadastro e áreas restritas</a></li>
                <li><a href="#uso-permitido" style={tocLinkStyle}>6. Uso permitido</a></li>
                <li><a href="#uso-proibido" style={tocLinkStyle}>7. Condutas proibidas</a></li>
                <li><a href="#propriedade" style={tocLinkStyle}>8. Propriedade intelectual</a></li>
                <li><a href="#conteudo-usuario" style={tocLinkStyle}>9. Conteúdo enviado por usuários</a></li>
                <li><a href="#links" style={tocLinkStyle}>10. Links externos</a></li>
                <li><a href="#cookies-privacidade" style={tocLinkStyle}>11. Cookies, privacidade e dados pessoais</a></li>
                <li><a href="#comunicacoes" style={tocLinkStyle}>12. Comunicações eletrônicas</a></li>
                <li><a href="#responsabilidade" style={tocLinkStyle}>13. Limitação de responsabilidade</a></li>
                <li><a href="#indenizacao" style={tocLinkStyle}>14. Indenização</a></li>
                <li><a href="#forca-maior" style={tocLinkStyle}>15. Caso fortuito e força maior</a></li>
                <li><a href="#modificacoes" style={tocLinkStyle}>16. Modificações destes termos</a></li>
                <li><a href="#cessao" style={tocLinkStyle}>17. Cessão</a></li>
                <li><a href="#independencia" style={tocLinkStyle}>18. Independência das cláusulas</a></li>
                <li><a href="#lei-foro" style={tocLinkStyle}>19. Lei aplicável e foro</a></li>
                <li><a href="#disposicoes" style={tocLinkStyle}>20. Disposições gerais</a></li>
                <li><a href="#contato" style={tocLinkStyle}>21. Contato</a></li>
              </ol>
            </nav>

            <h2 id="aceitacao" style={h2Style}>1. Aceitação dos termos</h2>
            <p>
              O acesso e a utilização deste site implicam aceitação integral e irrestrita destes
              Termos de Uso, da{' '}
              <Link href="/politica-de-privacidade">Política de Privacidade</Link> e da{' '}
              <Link href="/politica-de-cookies">Política de Cookies</Link>. O usuário declara ter
              capacidade legal para celebrar o presente instrumento e ter lido e compreendido seus
              termos. Caso não concorde com qualquer disposição, o usuário deve abster-se de
              utilizar o site.
            </p>

            <h2 id="definicoes" style={h2Style}>2. Definições</h2>
            <p>Para fins destes Termos, entende-se por:</p>
            <ul style={{ paddingLeft: 22 }}>
              <li><strong style={{ color: 'var(--branco)' }}>Navor:</strong> {siteConfig.legalName}, pessoa jurídica de direito privado, com sede em {siteConfig.contact.address}.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Site:</strong> conjunto de páginas digitais acessíveis pelo endereço {siteConfig.url} e seus subdomínios institucionais.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Usuário:</strong> toda pessoa física ou jurídica que acessa o site, com ou sem cadastro.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Conteúdo:</strong> qualquer informação, texto, imagem, vídeo, código ou material disponibilizado no site, de titularidade da Navor ou de seus licenciantes.</li>
              <li><strong style={{ color: 'var(--branco)' }}>LGPD:</strong> Lei nº 13.709, de 14 de agosto de 2018 (Lei Geral de Proteção de Dados Pessoais).</li>
              <li><strong style={{ color: 'var(--branco)' }}>Marco Civil:</strong> Lei nº 12.965, de 23 de abril de 2014 (Marco Civil da Internet).</li>
            </ul>

            <h2 id="objeto" style={h2Style}>3. Objeto do site</h2>
            <p>
              O site institucional da Navor tem por objeto: (i) apresentar informações sobre os
              serviços de logística, fulfillment, distribuição, armazenagem, transporte e tecnologia
              operacional da Navor; (ii) divulgar cases, conteúdos institucionais, vagas e
              comunicações corporativas; (iii) servir de canal de contato com áreas comercial,
              suporte, imprensa, parcerias e investidores; (iv) hospedar áreas restritas para
              clientes contratados, mediante autenticação. O site não constitui oferta vinculante
              de serviços, salvo quando expressamente assim indicado em proposta comercial formal
              ou instrumento contratual específico.
            </p>

            <h2 id="acesso" style={h2Style}>4. Acesso e disponibilidade</h2>
            <p>
              A Navor envidará esforços razoáveis para manter o site disponível em regime de 24
              horas por dia, 7 dias por semana, mas não garante disponibilidade ininterrupta. Janelas
              programadas de manutenção, falhas de provedores de infraestrutura, eventos de
              segurança ou casos fortuitos podem implicar suspensão temporária do serviço. A Navor
              não responde por indisponibilidades decorrentes de fatores fora do seu controle
              razoável.
            </p>

            <h2 id="cadastro" style={h2Style}>5. Cadastro e áreas restritas</h2>
            <p>
              Determinadas funcionalidades do site exigem cadastro prévio (por exemplo, a Área
              Empresarial). Ao se cadastrar, o usuário se obriga a fornecer informações verdadeiras,
              atualizadas e completas, e a manter sob sigilo absoluto suas credenciais de acesso.
              O usuário é integralmente responsável pelas ações praticadas em sua conta. Suspeita de
              uso não autorizado deve ser comunicada imediatamente pelo canal{' '}
              <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.
            </p>

            <h2 id="uso-permitido" style={h2Style}>6. Uso permitido</h2>
            <p>
              O usuário se compromete a utilizar o site exclusivamente para finalidades lícitas e
              em conformidade com estes Termos, com a legislação brasileira em vigor e com os
              direitos de terceiros. São usos permitidos, exemplificativamente: navegação para
              consulta de conteúdo público; envio de mensagens pelos formulários institucionais;
              compartilhamento de URLs em redes sociais; download de materiais expressamente
              disponibilizados para tanto; e acesso à área restrita conforme contrato firmado com
              a Navor.
            </p>

            <h2 id="uso-proibido" style={h2Style}>7. Condutas proibidas</h2>
            <p>É expressamente vedado ao usuário:</p>
            <ul style={{ paddingLeft: 22 }}>
              <li>Acessar áreas restritas sem autorização ou tentar burlar mecanismos de autenticação e segurança;</li>
              <li>Realizar engenharia reversa, descompilação ou raspagem (scraping) sistemática de qualquer parte do site;</li>
              <li>Empregar robôs, bots, web crawlers, ataques de força bruta, varreduras automatizadas ou ferramentas similares sem autorização escrita prévia;</li>
              <li>Conduzir testes de penetração ou intrusão sem programa formal de bug bounty ou autorização específica;</li>
              <li>Realizar ataques de negação de serviço (DoS/DDoS), envio massivo de requisições ou consumo abusivo de recursos;</li>
              <li>Inserir ou transmitir, por meio do site, conteúdo ilícito, ofensivo, racista, discriminatório, calunioso, difamatório, obsceno, fraudulento ou que viole direitos de terceiros;</li>
              <li>Distribuir malware, vírus, ransomware, spyware, código malicioso ou qualquer software prejudicial;</li>
              <li>Utilizar o site para spam, phishing, golpes, esquemas piramidais ou marketing abusivo;</li>
              <li>Coletar dados de terceiros para fins comerciais não autorizados;</li>
              <li>Imitar ou se passar por colaborador, parceiro ou representante da Navor;</li>
              <li>Reproduzir, comercializar ou redistribuir conteúdo proprietário sem autorização expressa e por escrito.</li>
            </ul>
            <p>
              O descumprimento destas vedações poderá resultar em bloqueio imediato de acesso,
              remoção de conteúdo, notificação às autoridades competentes e adoção das medidas
              cíveis e criminais cabíveis.
            </p>

            <h2 id="propriedade" style={h2Style}>8. Propriedade intelectual</h2>
            <p>
              Todos os elementos do site — incluindo, sem limitação, a marca Navor, logotipos,
              identidade visual, layout, arquitetura de informação, textos, ilustrações, fotografias,
              vídeos, infográficos, código-fonte, scripts, animações e demais materiais — são de
              propriedade da Navor ou estão a ela licenciados, e encontram-se protegidos pela
              legislação brasileira de propriedade intelectual, em especial pelas Leis nº 9.279/1996
              (Propriedade Industrial), nº 9.610/1998 (Direitos Autorais) e nº 9.609/1998 (Programa
              de Computador), além de tratados internacionais aplicáveis. É expressamente vedada
              qualquer reprodução, distribuição, exibição, exploração comercial, modificação ou
              criação de obras derivadas sem autorização prévia, expressa e por escrito da Navor.
            </p>

            <h2 id="conteudo-usuario" style={h2Style}>9. Conteúdo enviado por usuários</h2>
            <p>
              Ao enviar informações por meio dos formulários do site — incluindo dados de
              orçamento, contato ou candidatura a vagas — o usuário declara serem verdadeiras as
              informações fornecidas, garante deter o direito de submetê-las, e concede à Navor
              licença não exclusiva, gratuita e mundial para utilizar tais informações
              estritamente nas finalidades para as quais foram enviadas.
            </p>

            <h2 id="links" style={h2Style}>10. Links externos</h2>
            <p>
              O site pode conter links que direcionam o usuário a sites de terceiros. A inclusão
              desses links não implica endosso da Navor ao conteúdo ou às práticas de tais
              terceiros. A Navor não exerce controle sobre sites externos e, portanto, não se
              responsabiliza por seu conteúdo, sua disponibilidade, suas políticas ou pelos danos
              que possam resultar do seu acesso ou uso.
            </p>

            <h2 id="cookies-privacidade" style={h2Style}>11. Cookies, privacidade e dados pessoais</h2>
            <p>
              O tratamento de dados pessoais coletados pelo site rege-se pela{' '}
              <Link href="/politica-de-privacidade">Política de Privacidade</Link>, em conformidade
              com a LGPD. O uso de cookies e tecnologias similares está disciplinado na{' '}
              <Link href="/politica-de-cookies">Política de Cookies</Link>. Ambos os documentos
              integram, para todos os efeitos, estes Termos de Uso.
            </p>

            <h2 id="comunicacoes" style={h2Style}>12. Comunicações eletrônicas</h2>
            <p>
              Ao fornecer endereço de e-mail ou número de telefone, o usuário concorda em receber
              comunicações eletrônicas da Navor relacionadas ao motivo do contato — respostas a
              solicitações, confirmações, mensagens transacionais e materiais técnicos relevantes.
              Comunicações de marketing dependem de consentimento prévio, livre e específico, e
              poderão ser revogadas a qualquer momento por meio do mecanismo de descadastro
              presente em cada mensagem ou por solicitação direta ao DPO.
            </p>

            <h2 id="responsabilidade" style={h2Style}>13. Limitação de responsabilidade</h2>
            <p>
              A Navor envidará esforços razoáveis para manter o site preciso, atualizado e
              funcional, mas não garante ausência de imprecisões, erros tipográficos, omissões ou
              indisponibilidades temporárias. As informações exibidas têm caráter institucional e
              informativo; condições comerciais específicas, preços, prazos e níveis de serviço
              são definidos exclusivamente em proposta formal e contrato firmado entre as partes.
            </p>
            <p>
              Na máxima extensão permitida pela legislação aplicável, a Navor não responderá por
              danos indiretos, lucros cessantes, perda de oportunidade, perda de dados ou danos
              morais ou materiais que decorram do uso ou da impossibilidade de uso do site, ainda
              que advertida da possibilidade da ocorrência de tais danos. Nada nesta cláusula
              afasta as responsabilidades inafastáveis pelo Código de Defesa do Consumidor, quando
              aplicável.
            </p>

            <h2 id="indenizacao" style={h2Style}>14. Indenização</h2>
            <p>
              O usuário obriga-se a indenizar e a manter a Navor — bem como seus diretores,
              colaboradores, parceiros e prestadores — indenes em face de reclamações,
              responsabilizações, demandas, perdas, danos, custos e despesas (incluindo honorários
              advocatícios) decorrentes do uso indevido do site ou da violação destes Termos.
            </p>

            <h2 id="forca-maior" style={h2Style}>15. Caso fortuito e força maior</h2>
            <p>
              Nenhuma das partes responderá por descumprimento que decorra de caso fortuito ou de
              força maior, conforme definidos no Código Civil, comprovadamente inevitáveis e fora
              de seu controle razoável — incluindo, sem limitação, eventos climáticos extremos,
              greves gerais, conflitos armados, atos de autoridade, pandemias e falhas
              generalizadas de infraestrutura pública.
            </p>

            <h2 id="modificacoes" style={h2Style}>16. Modificações destes termos</h2>
            <p>
              A Navor poderá modificar estes Termos a qualquer tempo, mediante publicação da versão
              atualizada nesta página, com nova data de atualização. Alterações substanciais serão
              destacadas. O uso continuado do site após a publicação da versão revisada implica
              aceitação tácita dos novos termos.
            </p>

            <h2 id="cessao" style={h2Style}>17. Cessão</h2>
            <p>
              É vedada ao usuário a cessão de direitos ou obrigações decorrentes destes Termos sem
              prévia e expressa anuência da Navor. A Navor poderá, a seu critério, ceder, total ou
              parcialmente, os direitos e obrigações destes Termos a empresas do mesmo grupo
              econômico ou a sucessores legais.
            </p>

            <h2 id="independencia" style={h2Style}>18. Independência das cláusulas</h2>
            <p>
              A eventual nulidade ou inexequibilidade de qualquer cláusula destes Termos não
              afetará a validade das demais, que permanecerão em pleno vigor, devendo a cláusula
              afetada ser substituída por outra, lícita, que reflita o propósito original na
              máxima extensão possível.
            </p>

            <h2 id="lei-foro" style={h2Style}>19. Lei aplicável e foro</h2>
            <p>
              Estes Termos de Uso são regidos pelas leis da República Federativa do Brasil. Fica
              eleito o foro da Comarca de Cajamar, estado de São Paulo, como competente para
              dirimir quaisquer controvérsias decorrentes deste instrumento, com renúncia a
              qualquer outro, por mais privilegiado que seja, salvo regra de competência absoluta
              prevista em lei.
            </p>

            <h2 id="disposicoes" style={h2Style}>20. Disposições gerais</h2>
            <p>
              Estes Termos constituem o acordo integral entre Navor e usuário no que se refere ao
              uso do site, prevalecendo sobre quaisquer entendimentos anteriores. A tolerância
              eventual da Navor quanto ao descumprimento de qualquer cláusula não importa em
              renúncia, novação ou alteração tácita do instrumento.
            </p>

            <h2 id="contato" style={h2Style}>21. Contato</h2>
            <p>
              Dúvidas sobre estes Termos podem ser enviadas para{' '}
              <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>{' '}
              ou pelos demais canais listados em <Link href="/contato">Contato</Link>.
              Solicitações relativas a dados pessoais devem ser endereçadas ao Encarregado de
              Dados pelo e-mail{' '}
              <a href={`mailto:${siteConfig.contact.dpoEmail}`}>{siteConfig.contact.dpoEmail}</a>.
            </p>

            <p style={{ marginTop: 56, fontSize: 14, color: 'var(--cinza-med)' }}>
              Última atualização: {lastUpdated}.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
