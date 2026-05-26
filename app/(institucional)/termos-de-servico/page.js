import Link from 'next/link';
import { siteConfig } from '@/shared/config/site';
import { JsonLd } from '@/shared/seo/JsonLd';
import { buildBreadcrumb, buildWebPage } from '@/shared/seo/schema';

const pageUrl = `${siteConfig.url}/termos-de-servico`;
const pageTitle = 'Termos de Serviço';
const pageDescription =
  'Termos de Serviço da Navor: condições gerais aplicáveis à prestação de serviços logísticos — armazenagem, fulfillment, distribuição, transporte e tecnologia operacional. Documento institucional de referência; condições específicas constam de proposta comercial e contrato.';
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

export default function TermosDeServicoPage() {
  const breadcrumb = buildBreadcrumb([
    { name: 'Início', url: '/' },
    { name: pageTitle, url: '/termos-de-servico' },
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
              <span>termos de serviço</span>
            </div>
            <div className="eyebrow">Institucional</div>
            <h1>Termos de Serviço</h1>
            <p className="lead">
              Condições gerais aplicáveis à prestação de serviços logísticos pela{' '}
              {siteConfig.legalName}. Condições específicas, escopo, preço, indicadores e prazos
              são definidos em proposta comercial e contrato próprio firmado entre as partes, que
              prevalecem em caso de divergência com o presente instrumento.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="container" style={{ maxWidth: 880 }}>
          <article style={{ fontSize: 17, lineHeight: 1.75, color: 'var(--cinza-claro)' }}>
            <aside role="note" style={noteStyle}>
              <strong style={{ color: 'var(--branco)' }}>Aviso:</strong> Modelo institucional base.
              Estes termos não substituem o contrato específico de prestação de serviços firmado
              com cada cliente — aquele instrumento prevalece em caso de divergência. Revisão
              jurídica é obrigatória antes da publicação definitiva.
            </aside>

            <nav aria-label="Sumário desta página" style={tocStyle}>
              <strong style={{ color: 'var(--branco)', display: 'block', marginBottom: 12 }}>Sumário</strong>
              <ol style={tocListStyle}>
                <li><a href="#objeto" style={tocLinkStyle}>1. Objeto</a></li>
                <li><a href="#definicoes" style={tocLinkStyle}>2. Definições</a></li>
                <li><a href="#modalidades" style={tocLinkStyle}>3. Modalidades de serviço</a></li>
                <li><a href="#formalizacao" style={tocLinkStyle}>4. Formalização e proposta comercial</a></li>
                <li><a href="#obrigacoes-navor" style={tocLinkStyle}>5. Obrigações da Navor</a></li>
                <li><a href="#obrigacoes-cliente" style={tocLinkStyle}>6. Obrigações do cliente</a></li>
                <li><a href="#precos" style={tocLinkStyle}>7. Preço, faturamento, reajuste e mora</a></li>
                <li><a href="#sla" style={tocLinkStyle}>8. Nível de serviço (SLA)</a></li>
                <li><a href="#responsabilidade" style={tocLinkStyle}>9. Responsabilidade civil</a></li>
                <li><a href="#seguros" style={tocLinkStyle}>10. Seguros</a></li>
                <li><a href="#subcontratacao" style={tocLinkStyle}>11. Subcontratação</a></li>
                <li><a href="#confidencialidade" style={tocLinkStyle}>12. Confidencialidade</a></li>
                <li><a href="#dados-pessoais" style={tocLinkStyle}>13. Proteção de dados pessoais</a></li>
                <li><a href="#propriedade" style={tocLinkStyle}>14. Propriedade intelectual</a></li>
                <li><a href="#vigencia" style={tocLinkStyle}>15. Vigência e renovação</a></li>
                <li><a href="#rescisao" style={tocLinkStyle}>16. Rescisão</a></li>
                <li><a href="#multas" style={tocLinkStyle}>17. Multas e penalidades</a></li>
                <li><a href="#forca-maior" style={tocLinkStyle}>18. Caso fortuito e força maior</a></li>
                <li><a href="#cessao" style={tocLinkStyle}>19. Cessão</a></li>
                <li><a href="#comunicacoes" style={tocLinkStyle}>20. Comunicações</a></li>
                <li><a href="#independencia" style={tocLinkStyle}>21. Independência das cláusulas</a></li>
                <li><a href="#lei-foro" style={tocLinkStyle}>22. Lei aplicável e foro</a></li>
                <li><a href="#contato" style={tocLinkStyle}>23. Contato</a></li>
              </ol>
            </nav>

            <h2 id="objeto" style={h2Style}>1. Objeto</h2>
            <p>
              A Navor presta serviços logísticos integrados, abrangendo armazenagem, fulfillment,
              distribuição, transporte multimodal, tecnologia operacional (Navor OS) e serviços
              correlatos, conforme escopo, prazo e preço previstos em proposta comercial e
              formalizados em contrato específico. Estes Termos estabelecem a moldura geral
              aplicável a toda relação contratual, sem prejuízo das estipulações específicas que
              prevalecem em caso de divergência.
            </p>

            <h2 id="definicoes" style={h2Style}>2. Definições</h2>
            <ul style={{ paddingLeft: 22 }}>
              <li><strong style={{ color: 'var(--branco)' }}>Navor:</strong> {siteConfig.legalName}, prestadora dos serviços.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Cliente:</strong> pessoa física ou jurídica que contrata os serviços, identificada em proposta e contrato.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Contrato:</strong> instrumento bilateral celebrado entre Navor e cliente, contendo escopo, prazos, valores e SLA específicos.</li>
              <li><strong style={{ color: 'var(--branco)' }}>SLA:</strong> Service Level Agreement — conjunto de indicadores operacionais e respectivas metas pactuadas.</li>
              <li><strong style={{ color: 'var(--branco)' }}>OTIF:</strong> On Time In Full — indicador de entregas realizadas no prazo e com integridade.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Lead time:</strong> tempo total entre o recebimento do pedido e a entrega ao destinatário.</li>
              <li><strong style={{ color: 'var(--branco)' }}>WMS, TMS, OMS:</strong> sistemas de gestão de armazém, transporte e pedidos, respectivamente, integrantes da plataforma Navor OS.</li>
              <li><strong style={{ color: 'var(--branco)' }}>LGPD:</strong> Lei nº 13.709/2018.</li>
            </ul>

            <h2 id="modalidades" style={h2Style}>3. Modalidades de serviço</h2>
            <p>A Navor oferece, entre outras, as seguintes modalidades, sendo o escopo efetivo definido em contrato:</p>
            <ul style={{ paddingLeft: 22 }}>
              <li><strong style={{ color: 'var(--branco)' }}>Armazenagem:</strong> recebimento, conferência, endereçamento, guarda, controle de inventário e expedição de mercadorias em hubs operacionais Navor, com tecnologias de picking inteligente, AGVs, drones de inventário e acurácia auditada.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Fulfillment B2B e D2C:</strong> operação white-label com embalagem customizada, integração nativa a plataformas de e-commerce, gestão de devoluções e atendimento a marketplaces.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Distribuição e last mile:</strong> operação com frota dedicada e malha de parceiros regionais, ETA dinâmico, cobertura nacional e SLA de OTIF contratual.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Transporte multimodal:</strong> rodoviário, fluvial e aéreo, com perfis dedicados para carga refrigerada, controlada e granel.</li>
              <li><strong style={{ color: 'var(--branco)' }}>Tecnologia (Navor OS):</strong> licenciamento e operação da plataforma proprietária que unifica WMS, TMS, OMS e BI operacional, com APIs RESTful e webhooks idempotentes.</li>
            </ul>

            <h2 id="formalizacao" style={h2Style}>4. Formalização e proposta comercial</h2>
            <p>
              A contratação dos serviços ocorre mediante proposta comercial formal emitida pela
              Navor e aceita pelo cliente, integrada por contrato escrito que detalha escopo, preço,
              prazos, indicadores, anexos técnicos e demais condições. Comunicações por canais
              digitais informais (e-mail, mensageria) não substituem o contrato. A vigência do
              presente instrumento como referência geral persiste enquanto houver relação contratual
              ativa entre as partes.
            </p>

            <h2 id="obrigacoes-navor" style={h2Style}>5. Obrigações da Navor</h2>
            <p>São obrigações da Navor, sem prejuízo das demais previstas em contrato específico:</p>
            <ul style={{ paddingLeft: 22 }}>
              <li>Executar os serviços contratados com diligência profissional, segurança e dentro dos níveis de serviço pactuados;</li>
              <li>Manter, durante a vigência contratual, as certificações operacionais aplicáveis (ISO 9001, ISO 27001, GDP, SASSMAQ, OEA, entre outras pertinentes);</li>
              <li>Disponibilizar ao cliente visibilidade operacional adequada, conforme padrões contratados, incluindo acesso a dashboards, APIs e relatórios periódicos;</li>
              <li>Manter equipe treinada, com programas formais de capacitação técnica e de segurança no trabalho;</li>
              <li>Tratar dados pessoais nos termos da LGPD e da{' '}<Link href="/politica-de-privacidade">Política de Privacidade</Link>;</li>
              <li>Comunicar prontamente ao cliente eventos críticos que afetem a operação, com plano de ação e cronograma de retorno à normalidade;</li>
              <li>Manter sigilo sobre informações confidenciais do cliente, nos termos do contrato;</li>
              <li>Cumprir a legislação trabalhista, fiscal, ambiental, sanitária e demais aplicáveis à sua atividade.</li>
            </ul>

            <h2 id="obrigacoes-cliente" style={h2Style}>6. Obrigações do cliente</h2>
            <p>São obrigações do cliente, sem prejuízo das demais previstas em contrato específico:</p>
            <ul style={{ paddingLeft: 22 }}>
              <li>Fornecer à Navor, com precisão e tempestividade, informações operacionais necessárias à execução dos serviços, incluindo dados de pedidos, destinatários, características da carga e documentação fiscal;</li>
              <li>Acondicionar adequadamente a carga, em embalagem compatível com o tipo de produto e modalidade de transporte;</li>
              <li>Manter regularidade fiscal, emitindo notas fiscais e documentos auxiliares conforme legislação aplicável;</li>
              <li>Realizar os pagamentos nos prazos e condições pactuados, sob pena de aplicação das consequências contratuais;</li>
              <li>Respeitar as restrições operacionais aplicáveis a cargas perigosas, sensíveis, controladas ou de fluxo restrito;</li>
              <li>Comunicar à Navor, com antecedência razoável, alterações relevantes no volume, no perfil ou na sazonalidade da operação;</li>
              <li>Não utilizar os serviços para finalidades ilícitas ou contrárias aos termos pactuados;</li>
              <li>Manter sigilo sobre as informações confidenciais da Navor, nos termos do contrato.</li>
            </ul>

            <h2 id="precos" style={h2Style}>7. Preço, faturamento, reajuste e mora</h2>
            <p>
              O preço dos serviços, condições de pagamento, periodicidade de faturamento, índice e
              periodicidade de reajuste, encargos por inadimplemento e demais condições financeiras
              são definidos em proposta comercial e contrato específico. Salvo disposição contrária,
              o atraso no pagamento sujeita o cliente a multa moratória, juros e correção monetária
              nos termos contratuais e da legislação aplicável, sem prejuízo da suspensão dos
              serviços e demais sanções pactuadas.
            </p>

            <h2 id="sla" style={h2Style}>8. Nível de serviço (SLA)</h2>
            <p>
              Os indicadores operacionais — incluindo, entre outros, OTIF, lead time, acuracidade
              de inventário, integridade de carga, tempo de resposta de suporte e disponibilidade
              de plataforma — são definidos em anexo técnico ao contrato, com as respectivas metas,
              janelas de medição, fórmulas de apuração, bônus por superação, descontos por
              descumprimento e regras de exceção. O monitoramento é contínuo e os relatórios são
              compartilhados na periodicidade contratada.
            </p>

            <h2 id="responsabilidade" style={h2Style}>9. Responsabilidade civil</h2>
            <p>
              A responsabilidade civil da Navor pela prestação dos serviços observará os limites e
              condições estabelecidos no contrato, dentro dos parâmetros da legislação aplicável,
              incluindo o Código Civil, a legislação específica de transporte (Lei nº 11.442/2007 e
              demais normas pertinentes) e o Código de Defesa do Consumidor quando aplicável. Salvo
              dolo ou culpa grave, a responsabilidade da Navor por danos diretos não excederá os
              limites contratualmente pactuados, e não abrangerá lucros cessantes ou danos
              indiretos, observadas as ressalvas legais.
            </p>

            <h2 id="seguros" style={h2Style}>10. Seguros</h2>
            <p>
              A Navor mantém apólices de seguro adequadas à sua atividade, incluindo, conforme
              aplicável, responsabilidade civil, transporte de carga, armazenagem e responsabilidade
              profissional. A cobertura específica aplicável à operação do cliente, com respectivos
              limites e franquias, é detalhada em anexo ao contrato. Coberturas adicionais
              específicas podem ser contratadas mediante acordo.
            </p>

            <h2 id="subcontratacao" style={h2Style}>11. Subcontratação</h2>
            <p>
              A Navor poderá subcontratar terceiros — em particular transportadores autônomos e
              parceiros regionais — para execução parcial dos serviços, observando os padrões de
              qualidade, segurança e compliance aplicáveis. A subcontratação não exime a Navor de
              suas obrigações perante o cliente. Quando exigida pelo contrato, a relação de
              subcontratados é informada e atualizada periodicamente.
            </p>

            <h2 id="confidencialidade" style={h2Style}>12. Confidencialidade</h2>
            <p>
              As partes obrigam-se a tratar como confidenciais todas as informações a que tenham
              acesso em razão da relação contratual — incluindo dados operacionais, comerciais,
              tecnológicos e estratégicos — empregando, no mínimo, o mesmo grau de cuidado que
              dispensam às suas próprias informações sensíveis. A obrigação de confidencialidade
              subsiste por prazo determinado no contrato, mesmo após o término da relação
              contratual, observadas as exceções legais.
            </p>

            <h2 id="dados-pessoais" style={h2Style}>13. Proteção de dados pessoais</h2>
            <p>
              Quando o cliente compartilhar dados pessoais com a Navor para execução dos serviços,
              as partes atuarão conforme a LGPD, em arranjo de controlador, operador ou
              cocontrolador, conforme a finalidade específica do tratamento. Tal disciplina é
              detalhada em adendo de proteção de dados (DPA) que integra o contrato, contendo, no
              mínimo: descrição do tratamento, base legal, prazo de retenção, medidas de
              segurança, regras de transferência internacional, gestão de incidentes e cláusulas
              de auditoria. O tratamento de dados realizado pelo site institucional rege-se pela
              {' '}<Link href="/politica-de-privacidade">Política de Privacidade</Link>.
            </p>

            <h2 id="propriedade" style={h2Style}>14. Propriedade intelectual</h2>
            <p>
              Os direitos de propriedade intelectual relacionados à plataforma Navor OS, aos
              processos operacionais, manuais e demais materiais desenvolvidos pela Navor
              permanecem de sua exclusiva titularidade, sendo apenas licenciados ao cliente, em
              caráter não exclusivo e intransferível, exclusivamente para uso conforme escopo
              contratual. Dados, marcas e ativos do cliente, por sua vez, permanecem de sua
              titularidade.
            </p>

            <h2 id="vigencia" style={h2Style}>15. Vigência e renovação</h2>
            <p>
              A vigência do contrato, suas hipóteses de renovação automática e prazos de
              denúncia são definidos no instrumento específico. Salvo disposição contrária, o
              contrato é celebrado por prazo determinado, renovável por períodos iguais e
              sucessivos, mediante manifestação expressa das partes ou na ausência de denúncia no
              prazo estipulado.
            </p>

            <h2 id="rescisao" style={h2Style}>16. Rescisão</h2>
            <p>
              O contrato pode ser rescindido nas seguintes hipóteses, observados os procedimentos
              contratuais: (i) por acordo entre as partes; (ii) por denúncia imotivada de qualquer
              parte, mediante aviso prévio escrito no prazo previsto em contrato; (iii) por
              descumprimento substancial de obrigação contratual, não sanado no prazo concedido
              para regularização; (iv) por decretação de recuperação judicial, falência,
              insolvência ou estado equivalente de qualquer das partes; (v) pelas demais hipóteses
              legais. A rescisão não exime as partes do cumprimento das obrigações já constituídas,
              nem das obrigações que, por sua natureza, sobrevivam à extinção contratual
              (confidencialidade, indenização, foro).
            </p>

            <h2 id="multas" style={h2Style}>17. Multas e penalidades</h2>
            <p>
              Multas, penalidades e mecanismos de descontos por descumprimento de SLA são definidos
              no contrato e em seus anexos técnicos. As multas têm caráter compensatório e não
              afastam a obrigação de indenizar perdas e danos eventualmente comprovados em montante
              superior, na forma da lei.
            </p>

            <h2 id="forca-maior" style={h2Style}>18. Caso fortuito e força maior</h2>
            <p>
              Nenhuma das partes responderá por descumprimento que decorra de caso fortuito ou de
              força maior, nos termos do Código Civil — comprovadamente inevitáveis e fora do
              controle razoável da parte afetada, incluindo, sem limitação: eventos climáticos
              extremos, greves gerais não restritas a uma das partes, paralisações de transporte
              público regulamentadas, atos de autoridade pública, conflitos armados, pandemias e
              falhas generalizadas de infraestrutura pública.
            </p>

            <h2 id="cessao" style={h2Style}>19. Cessão</h2>
            <p>
              A cessão total ou parcial de direitos e obrigações decorrentes do contrato depende
              de anuência prévia e expressa da contraparte, salvo cessão a empresas do mesmo grupo
              econômico, hipótese em que basta comunicação formal com antecedência razoável.
            </p>

            <h2 id="comunicacoes" style={h2Style}>20. Comunicações</h2>
            <p>
              As comunicações formais entre as partes serão realizadas por escrito, em formato
              físico ou eletrônico, para os endereços indicados no contrato. Notificações com
              efeito legal devem observar o canal e o procedimento expressamente previstos para
              tanto.
            </p>

            <h2 id="independencia" style={h2Style}>21. Independência das cláusulas</h2>
            <p>
              A eventual nulidade, ilegalidade ou inexequibilidade de qualquer cláusula destes
              Termos ou do contrato não afetará a validade das demais cláusulas, que permanecerão
              em pleno vigor. A cláusula afetada será substituída por outra, lícita, que preserve
              o propósito original na máxima extensão possível.
            </p>

            <h2 id="lei-foro" style={h2Style}>22. Lei aplicável e foro</h2>
            <p>
              Estes Termos e os contratos que com eles se relacionem são regidos pelas leis da
              República Federativa do Brasil. Fica eleito o foro da Comarca de Cajamar, estado de
              São Paulo, como competente para dirimir controvérsias decorrentes destes Termos,
              salvo regra de competência absoluta ou foro diverso expressamente pactuado no
              contrato específico.
            </p>

            <h2 id="contato" style={h2Style}>23. Contato</h2>
            <p>
              Dúvidas comerciais ou contratuais podem ser encaminhadas para{' '}
              <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>{' '}
              ou pelos canais listados em <Link href="/contato">Contato</Link>. Solicitações
              relativas à proteção de dados pessoais devem ser endereçadas ao Encarregado de Dados
              pelo e-mail{' '}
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
