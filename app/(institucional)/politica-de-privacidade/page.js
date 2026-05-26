import Link from 'next/link';
import { siteConfig } from '@/shared/config/site';
import { JsonLd } from '@/shared/seo/JsonLd';
import { buildBreadcrumb, buildWebPage } from '@/shared/seo/schema';

const pageUrl = `${siteConfig.url}/politica-de-privacidade`;
const pageTitle = 'Política de Privacidade';
const pageDescription =
  'Política de Privacidade da Navor — LGPD: como coletamos, usamos, compartilhamos e protegemos dados pessoais. Direitos do titular, bases legais, tempo de retenção e canais para exercício de direitos.';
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
const h3Style = { fontSize: 19, marginTop: 32, marginBottom: 12, color: 'var(--branco)' };
const noteStyle = {
  background: 'rgba(255,107,26,.08)',
  border: '1px solid rgba(255,107,26,.35)',
  borderRadius: 8,
  padding: '16px 20px',
  marginBottom: 40,
  fontSize: 15,
};

export default function PoliticaPrivacidadePage() {
  const breadcrumb = buildBreadcrumb([
    { name: 'Início', url: '/' },
    { name: pageTitle, url: '/politica-de-privacidade' },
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
              <span>política de privacidade</span>
            </div>
            <div className="eyebrow">Institucional · LGPD</div>
            <h1>Política de Privacidade</h1>
            <p className="lead">
              Esta política descreve, com transparência integral, como a {siteConfig.legalName}{' '}
              trata dados pessoais em seus canais digitais e em sua operação logística, em estrita
              conformidade com a Lei nº 13.709/2018 — Lei Geral de Proteção de Dados Pessoais
              (LGPD) — e com a regulamentação editada pela Autoridade Nacional de Proteção de
              Dados (ANPD).
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="container" style={{ maxWidth: 880 }}>
          <article style={{ fontSize: 17, lineHeight: 1.75, color: 'var(--cinza-claro)' }}>
            <aside role="note" style={noteStyle}>
              <strong style={{ color: 'var(--branco)' }}>Aviso:</strong> Este documento é um
              modelo institucional base. Antes de publicar em produção, recomenda-se revisão por
              profissional jurídico responsável pela conformidade com a LGPD, considerando as
              particularidades operacionais da Navor (notadamente as relativas a dados de carga,
              destinatários e clientes contratantes).
            </aside>

            <nav aria-label="Sumário desta página" style={tocStyle}>
              <strong style={{ color: 'var(--branco)', display: 'block', marginBottom: 12 }}>Sumário</strong>
              <ol style={tocListStyle}>
                <li><a href="#introducao" style={tocLinkStyle}>1. Introdução e escopo</a></li>
                <li><a href="#definicoes" style={tocLinkStyle}>2. Definições</a></li>
                <li><a href="#controlador" style={tocLinkStyle}>3. Identificação do controlador e do Encarregado</a></li>
                <li><a href="#dados-coletados" style={tocLinkStyle}>4. Quais dados coletamos</a></li>
                <li><a href="#como-coletamos" style={tocLinkStyle}>5. Como coletamos os dados</a></li>
                <li><a href="#finalidades" style={tocLinkStyle}>6. Para que utilizamos os dados</a></li>
                <li><a href="#base-legal" style={tocLinkStyle}>7. Bases legais do tratamento</a></li>
                <li><a href="#compartilhamento" style={tocLinkStyle}>8. Compartilhamento de dados</a></li>
                <li><a href="#transferencia" style={tocLinkStyle}>9. Transferência internacional</a></li>
                <li><a href="#retencao" style={tocLinkStyle}>10. Tempo de retenção</a></li>
                <li><a href="#direitos" style={tocLinkStyle}>11. Direitos do titular</a></li>
                <li><a href="#como-exercer" style={tocLinkStyle}>12. Como exercer seus direitos</a></li>
                <li><a href="#seguranca" style={tocLinkStyle}>13. Segurança da informação</a></li>
                <li><a href="#incidentes" style={tocLinkStyle}>14. Incidentes de segurança</a></li>
                <li><a href="#automatizadas" style={tocLinkStyle}>15. Decisões automatizadas</a></li>
                <li><a href="#menores" style={tocLinkStyle}>16. Crianças e adolescentes</a></li>
                <li><a href="#cookies" style={tocLinkStyle}>17. Cookies e tecnologias similares</a></li>
                <li><a href="#alteracoes" style={tocLinkStyle}>18. Alterações desta política</a></li>
                <li><a href="#anpd" style={tocLinkStyle}>19. Reclamações à ANPD</a></li>
                <li><a href="#contato" style={tocLinkStyle}>20. Canais de contato</a></li>
              </ol>
            </nav>

            <h2 id="introducao" style={h2Style}>1. Introdução e escopo</h2>
            <p>
              A {siteConfig.legalName} (&quot;Navor&quot;, &quot;nós&quot;) reconhece a privacidade
              como direito fundamental e adota, em todas as suas operações, princípios de
              transparência, finalidade, adequação, necessidade, livre acesso, qualidade dos
              dados, prevenção, não discriminação e responsabilização, conforme art. 6º da LGPD.
            </p>
            <p>
              A presente política se aplica ao tratamento de dados pessoais realizado por meio
              dos canais digitais da Navor — site institucional, áreas restritas, formulários,
              comunicações eletrônicas — e a tratamentos realizados em sua atividade logística
              (recebimento, armazenagem, transporte e distribuição de mercadorias), na medida em
              que envolvam dados pessoais de destinatários, contatos comerciais ou outros
              titulares.
            </p>

            <h2 id="definicoes" style={h2Style}>2. Definições</h2>
            <p>Para os fins desta política, adotam-se as definições da LGPD (art. 5º), em especial:</p>
            <ul style={{ paddingLeft: 22 }}>
              <li><strong style={{ color: 'var(--branco)' }}>Dado pessoal:</strong> qualquer informação relacionada a pessoa natural identificada ou identificável.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Dado pessoal sensível:</strong> dado sobre origem racial ou étnica, convicção religiosa, opinião política, filiação a sindicato ou organização de caráter religioso, filosófico ou político, dado referente à saúde ou à vida sexual, dado genético ou biométrico, quando vinculado a uma pessoa natural.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Titular:</strong> pessoa natural a quem se referem os dados pessoais.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Controlador:</strong> pessoa a quem compete decisões sobre o tratamento de dados pessoais.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Operador:</strong> pessoa que realiza o tratamento em nome do controlador.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Tratamento:</strong> toda operação realizada com dados pessoais — coleta, classificação, utilização, armazenamento, compartilhamento, transferência, eliminação, entre outras.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Consentimento:</strong> manifestação livre, informada e inequívoca pela qual o titular concorda com o tratamento de seus dados para finalidade determinada.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Encarregado (DPO):</strong> pessoa indicada pelo controlador como canal de comunicação com titulares e com a ANPD.</li>
            </ul>

            <h2 id="controlador" style={h2Style}>3. Identificação do controlador e do Encarregado</h2>
            <p>
              <strong style={{ color: 'var(--branco)' }}>Controlador:</strong>{' '}
              {siteConfig.legalName}, pessoa jurídica de direito privado, inscrita no CNPJ sob nº
              00.000.000/0001-00 (a confirmar), com sede em {siteConfig.contact.address}.
            </p>
            <p>
              <strong style={{ color: 'var(--branco)' }}>Encarregado pelo Tratamento de Dados Pessoais (DPO):</strong>{' '}
              equipe de privacidade da Navor, contato por meio do e-mail{' '}
              <a href={`mailto:${siteConfig.contact.dpoEmail}`}>{siteConfig.contact.dpoEmail}</a>.
            </p>
            <p>
              Em determinados tratamentos realizados em nome de clientes contratantes
              (especialmente operações logísticas de armazenagem e distribuição), a Navor atuará na
              condição de <em>operador</em>, sob instruções do cliente controlador, conforme
              definido em adendo contratual de proteção de dados.
            </p>

            <h2 id="dados-coletados" style={h2Style}>4. Quais dados coletamos</h2>
            <p>Os dados pessoais tratados pela Navor podem ser agrupados nas seguintes categorias:</p>
            <h3 style={h3Style}>4.1. Dados de identificação e contato</h3>
            <p>Nome completo, e-mail, telefone, cargo, empresa, fornecidos ativamente em formulários de orçamento, contato, rastreamento, candidatura a vagas, área empresarial e canais correlatos.</p>
            <h3 style={h3Style}>4.2. Dados de navegação</h3>
            <p>Endereço IP, identificadores de dispositivo, tipo e versão de navegador, sistema operacional, páginas visitadas, tempo de permanência, fonte de origem, idioma, fuso horário e dados de interação — coletados automaticamente por cookies, tags e ferramentas de analytics.</p>
            <h3 style={h3Style}>4.3. Dados operacionais e logísticos</h3>
            <p>Para clientes contratantes e seus destinatários: dados de pedidos, endereços, descrição e características da carga, datas e janelas de entrega, indicadores de OTIF, dados de assinatura no recebimento, comprovantes de entrega.</p>
            <h3 style={h3Style}>4.4. Dados profissionais (recrutamento)</h3>
            <p>Currículo, experiência profissional, formação acadêmica, pretensão salarial e demais informações fornecidas em candidatura a vagas.</p>
            <h3 style={h3Style}>4.5. Dados financeiros e fiscais</h3>
            <p>Para clientes ativos: razão social, CNPJ, inscrições estaduais e municipais, dados bancários para faturamento, informações tributárias necessárias à emissão de notas fiscais e cobrança.</p>
            <h3 style={h3Style}>4.6. Dados sensíveis</h3>
            <p>A Navor não solicita rotineiramente dados pessoais sensíveis. Eventualmente, podem ser tratados dados biométricos para controle de acesso em hubs (a hipóteses específicas) ou dados de saúde no contexto de programas internos de saúde ocupacional, sempre com base legal específica e medidas de segurança reforçadas.</p>

            <h2 id="como-coletamos" style={h2Style}>5. Como coletamos os dados</h2>
            <ul style={{ paddingLeft: 22 }}>
              <li><strong style={{ color: 'var(--branco)' }}>Diretamente do titular:</strong> quando você preenche formulários, envia e-mails, conversa com nosso time, cria contas na área empresarial ou se candidata a vagas.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Automaticamente:</strong> por meio de cookies, tags, logs de servidor e ferramentas de analytics, quando você navega em nossos canais digitais.</li>
              <li><strong style={{ color: 'var(--branco)' }}>De terceiros:</strong> em situações específicas, dados podem ser recebidos de clientes contratantes (no caso de dados de destinatários de carga), de plataformas de recrutamento, de fontes públicas (consultas regulatórias) ou de parceiros comerciais expressamente autorizados.</li>
            </ul>

            <h2 id="finalidades" style={h2Style}>6. Para que utilizamos os dados</h2>
            <p>Tratamos dados pessoais para as seguintes finalidades, observada a base legal correspondente:</p>
            <ul style={{ paddingLeft: 22 }}>
              <li>Responder solicitações de contato, orçamento, suporte, imprensa, parcerias e investidores;</li>
              <li>Celebrar e executar contratos de prestação de serviços logísticos;</li>
              <li>Realizar entregas, gerir devoluções e suportar destinatários de carga;</li>
              <li>Cumprir obrigações legais, regulatórias, fiscais, trabalhistas e contratuais;</li>
              <li>Manter a operação do site, das áreas restritas e dos sistemas operacionais Navor;</li>
              <li>Prevenir e investigar fraudes, ataques cibernéticos e usos indevidos;</li>
              <li>Conduzir processos seletivos e gerir o banco de talentos;</li>
              <li>Realizar análises agregadas e melhorar nossos serviços e canais digitais;</li>
              <li>Enviar comunicações comerciais e materiais técnicos, mediante consentimento prévio quando aplicável;</li>
              <li>Defender direitos da Navor em processos administrativos, judiciais e arbitrais.</li>
            </ul>

            <h2 id="base-legal" style={h2Style}>7. Bases legais do tratamento</h2>
            <p>
              Todo tratamento de dados pessoais é fundamentado em uma das hipóteses legais
              previstas nos arts. 7º e 11 da LGPD. Aplicamos, conforme a finalidade, especialmente:
            </p>
            <ul style={{ paddingLeft: 22 }}>
              <li><strong style={{ color: 'var(--branco)' }}>Consentimento (art. 7º, I):</strong> para envio de comunicações de marketing e para finalidades em que o consentimento é a base mais adequada.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Cumprimento de obrigação legal ou regulatória (art. 7º, II):</strong> para emissão de documentos fiscais, atendimento a requisições de autoridades, manutenção de registros obrigatórios.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Execução de contrato ou procedimentos preliminares a pedido do titular (art. 7º, V):</strong> para responder solicitações comerciais, executar serviços contratados, processar entregas.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Exercício regular de direitos (art. 7º, VI):</strong> para defesa em processos judiciais, administrativos e arbitrais.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Legítimo interesse (art. 7º, IX):</strong> para segurança da informação, prevenção a fraudes, manutenção e melhoria dos serviços, conforme análise de balanceamento documentada (LIA).</li>
              <li><strong style={{ color: 'var(--branco)' }}>Proteção da vida e da incolumidade física (art. 7º, VII):</strong> em situações específicas de emergência operacional.</li>
            </ul>

            <h2 id="compartilhamento" style={h2Style}>8. Compartilhamento de dados</h2>
            <p>
              A Navor compartilha dados pessoais somente quando necessário ao cumprimento das
              finalidades descritas, observadas as bases legais aplicáveis, com as seguintes
              categorias de destinatários:
            </p>
            <ul style={{ paddingLeft: 22 }}>
              <li><strong style={{ color: 'var(--branco)' }}>Operadores e prestadores de serviço:</strong> provedores de hospedagem (cloud), CDN, analytics, prevenção de fraudes, comunicação por e-mail, atendimento e telefonia, vinculados a contratos com cláusulas de proteção de dados.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Parceiros logísticos:</strong> transportadores autônomos, parceiros regionais de last mile, frotas terceirizadas — quando indispensáveis à execução do serviço contratado.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Autoridades públicas:</strong> em cumprimento de ordens judiciais, requisições legais, obrigações regulatórias ou para defesa de direitos da Navor.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Empresas do mesmo grupo econômico:</strong> para fins administrativos e operacionais, com salvaguardas adequadas.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Sucessores em operações societárias:</strong> em hipóteses de fusão, aquisição ou reorganização societária, com comunicação prévia aos titulares quando legalmente exigida.</li>
            </ul>
            <p>A Navor não vende dados pessoais a terceiros.</p>

            <h2 id="transferencia" style={h2Style}>9. Transferência internacional de dados</h2>
            <p>
              Determinados fornecedores de tecnologia (hospedagem em cloud, analytics, e-mail
              corporativo) podem manter infraestrutura fora do território nacional. Nessas
              hipóteses, a transferência internacional ocorrerá apenas para países com nível de
              proteção adequado ou mediante garantias específicas previstas no art. 33 da LGPD,
              incluindo cláusulas contratuais padrão, normas corporativas globais e selos ou
              certificações reconhecidos pela ANPD.
            </p>

            <h2 id="retencao" style={h2Style}>10. Tempo de retenção</h2>
            <p>
              Os dados pessoais são mantidos pelo tempo necessário ao cumprimento das finalidades
              descritas, observados os prazos legais aplicáveis. De forma orientativa e sem
              prejuízo de prazos específicos pactuados ou previstos em lei:
            </p>
            <ul style={{ paddingLeft: 22 }}>
              <li>Dados de contato e leads comerciais: até 24 meses após o último contato significativo, salvo manifestação contrária do titular ou base legal específica.</li>
              <li>Dados contratuais e fiscais: pelo prazo prescricional e regulatório aplicável (em regra, 5 a 10 anos após o término da relação contratual).</li>
              <li>Dados de candidatos em processos seletivos: até 12 meses após a finalização do processo, salvo consentimento específico para banco de talentos.</li>
              <li>Logs de navegação e acesso: conforme exigido pelo Marco Civil da Internet (Lei nº 12.965/2014, art. 15), pelo prazo mínimo de 6 meses.</li>
              <li>Dados sensíveis (quando aplicável): pelo menor prazo possível à finalidade específica.</li>
            </ul>
            <p>
              Após o término dos prazos de retenção, os dados são eliminados ou submetidos a
              processo de anonimização irreversível, conforme art. 16 da LGPD.
            </p>

            <h2 id="direitos" style={h2Style}>11. Direitos do titular</h2>
            <p>Nos termos do art. 18 da LGPD, o titular tem direito a obter da Navor, em relação aos dados que lhe digam respeito:</p>
            <ol style={{ paddingLeft: 22 }}>
              <li>Confirmação da existência de tratamento;</li>
              <li>Acesso aos dados;</li>
              <li>Correção de dados incompletos, inexatos ou desatualizados;</li>
              <li>Anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desconformidade com a LGPD;</li>
              <li>Portabilidade dos dados a outro fornecedor de serviço ou produto, observados o segredo comercial e industrial e regulamentação da ANPD;</li>
              <li>Eliminação dos dados pessoais tratados com base no consentimento, ressalvadas as hipóteses do art. 16 da LGPD;</li>
              <li>Informação sobre entidades públicas e privadas com as quais o controlador realizou uso compartilhado de dados;</li>
              <li>Informação sobre a possibilidade de não fornecer consentimento e as consequências da negativa;</li>
              <li>Revogação do consentimento, nos termos do art. 8º, §5º, da LGPD;</li>
              <li>Oposição a tratamento realizado com fundamento em uma das hipóteses de dispensa de consentimento, em caso de descumprimento da LGPD;</li>
              <li>Revisão de decisões tomadas unicamente com base em tratamento automatizado, nos termos do art. 20 da LGPD.</li>
            </ol>

            <h2 id="como-exercer" style={h2Style}>12. Como exercer seus direitos</h2>
            <p>
              Solicitações relacionadas ao exercício dos direitos do titular devem ser enviadas ao
              Encarregado pelo Tratamento de Dados Pessoais, pelo e-mail{' '}
              <a href={`mailto:${siteConfig.contact.dpoEmail}`}>{siteConfig.contact.dpoEmail}</a>.
              Para sua segurança, podemos solicitar informações adicionais que permitam confirmar
              a identidade do titular, mitigando o risco de fraude.
            </p>
            <p>
              Respondemos a solicitações no prazo razoável previsto na LGPD e na regulamentação da
              ANPD (atualmente, em regra, 15 dias úteis para a maioria das requisições, podendo
              variar conforme complexidade). Em casos em que a solicitação não puder ser atendida,
              forneceremos justificativa por escrito.
            </p>

            <h2 id="seguranca" style={h2Style}>13. Segurança da informação</h2>
            <p>
              A Navor adota medidas técnicas e organizacionais apropriadas à proteção dos dados
              pessoais contra acessos não autorizados, perda, alteração indevida ou destruição,
              compatíveis com a natureza dos dados e os riscos envolvidos, incluindo:
            </p>
            <ul style={{ paddingLeft: 22 }}>
              <li>Criptografia em trânsito (TLS) e, quando aplicável, em repouso;</li>
              <li>Controles de acesso por privilégio mínimo, autenticação multifator para sistemas críticos e segregação de ambientes;</li>
              <li>Monitoramento contínuo, registros de auditoria e detecção de anomalias;</li>
              <li>Programa formal de gestão de vulnerabilidades, atualização periódica e hardening;</li>
              <li>Programa de conscientização e treinamento de colaboradores;</li>
              <li>Cláusulas contratuais de proteção de dados com operadores e parceiros;</li>
              <li>Operação certificada em ISO 27001 (gestão da segurança da informação) e ISO 9001 (gestão da qualidade).</li>
            </ul>

            <h2 id="incidentes" style={h2Style}>14. Incidentes de segurança</h2>
            <p>
              Em caso de incidente de segurança que possa acarretar risco ou dano relevante aos
              titulares, a Navor comunicará a ANPD e os titulares afetados nos termos do art. 48
              da LGPD e da regulamentação aplicável, contendo, no mínimo: descrição da natureza do
              incidente, dados afetados, medidas adotadas para mitigação, riscos relacionados e
              medidas a serem tomadas pelos titulares.
            </p>

            <h2 id="automatizadas" style={h2Style}>15. Decisões automatizadas</h2>
            <p>
              A Navor pode utilizar ferramentas de processamento automatizado para finalidades
              operacionais — roteirização, antifraude, segmentação de comunicação. Quando uma
              decisão tomada unicamente com base em tratamento automatizado afetar interesses do
              titular, garantimos o direito à revisão por pessoa natural e o fornecimento de
              informações claras sobre os critérios e procedimentos utilizados, observados o
              segredo comercial e industrial, nos termos do art. 20 da LGPD.
            </p>

            <h2 id="menores" style={h2Style}>16. Crianças e adolescentes</h2>
            <p>
              Os serviços e canais digitais da Navor não são direcionados a crianças (menores de
              12 anos). Eventualmente podemos tratar dados de adolescentes em contexto operacional
              específico, sempre observado o art. 14 da LGPD, com prevalência do melhor interesse
              do titular e exigência de consentimento específico e em destaque dado por pelo menos
              um dos pais ou responsável legal, quando assim exigido.
            </p>

            <h2 id="cookies" style={h2Style}>17. Cookies e tecnologias similares</h2>
            <p>
              Detalhes sobre o uso de cookies e tecnologias similares (local storage, pixels, SDKs)
              estão descritos em documento específico, a{' '}
              <Link href="/politica-de-cookies">Política de Cookies</Link>, que integra esta
              política de privacidade para todos os efeitos.
            </p>

            <h2 id="alteracoes" style={h2Style}>18. Alterações desta política</h2>
            <p>
              Esta política pode ser atualizada periodicamente para refletir mudanças nas
              operações da Navor, na tecnologia, na legislação ou nas melhores práticas de
              privacidade. Alterações substanciais serão sinalizadas com destaque na página,
              com indicação da data da revisão. Recomendamos consulta periódica.
            </p>

            <h2 id="anpd" style={h2Style}>19. Reclamações à ANPD</h2>
            <p>
              Sem prejuízo do canal direto com o Encarregado da Navor, o titular pode apresentar
              reclamação à Autoridade Nacional de Proteção de Dados (ANPD) caso entenda que seus
              direitos não foram adequadamente atendidos. Recomendamos que, antes de recorrer à
              autoridade, o titular tente solucionar a questão diretamente conosco — temos
              compromisso público com a resolução adequada e tempestiva das demandas.
            </p>

            <h2 id="contato" style={h2Style}>20. Canais de contato</h2>
            <ul style={{ paddingLeft: 22 }}>
              <li><strong style={{ color: 'var(--branco)' }}>Encarregado de Dados (DPO):</strong>{' '}
                <a href={`mailto:${siteConfig.contact.dpoEmail}`}>{siteConfig.contact.dpoEmail}</a></li>
              <li><strong style={{ color: 'var(--branco)' }}>Contato comercial e geral:</strong>{' '}
                <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a></li>
              <li><strong style={{ color: 'var(--branco)' }}>Telefone:</strong>{' '}
                <a href={`tel:${siteConfig.contact.phone.replace(/\D/g, '')}`}>{siteConfig.contact.phone}</a></li>
              <li><strong style={{ color: 'var(--branco)' }}>Endereço:</strong> {siteConfig.contact.address}</li>
              <li><strong style={{ color: 'var(--branco)' }}>ANPD:</strong>{' '}
                <a href="https://www.gov.br/anpd/pt-br" target="_blank" rel="noopener noreferrer">www.gov.br/anpd</a></li>
            </ul>

            <p style={{ marginTop: 56, fontSize: 14, color: 'var(--cinza-med)' }}>
              Última atualização: {lastUpdated}.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
