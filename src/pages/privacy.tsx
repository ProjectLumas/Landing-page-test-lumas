import { Meta } from '../layout/Meta';

const PrivacyPolicy = () => (
  <div className="font-sans text-gray-800 antialiased">
    <Meta
      title="Política de Privacidade - Lumas Projects"
      description="Entenda como a Lumas Projects acede, usa e protege os seus dados para fornecer nossos serviços de automação."
    />
    <div className="prose prose-lg mx-auto max-w-screen-lg p-8">
      <h1>Política de Privacidade</h1>
      <p>
        <em>Última atualização: 29 de Julho de 2025</em>
      </p>
      <p>
        A sua privacidade é um pilar fundamental da{' '}
        <strong>Lumas Projects</strong>. Esta Política de Privacidade descreve
        como acedemos, usamos e protegemos as informações da sua Conta Google ao
        utilizar os nossos serviços de automação (“Serviços”) através do nosso
        site lumasprojects.com. O nosso compromisso é aceder apenas aos dados
        estritamente necessários para a execução das automações que você
        configura.
      </p>

      <h2>1. Informações que Acedemos e a Finalidade Precisa</h2>
      <p>
        Para operar os nossos Serviços, a nossa aplicação solicita permissões
        específicas à sua Conta Google. Abaixo detalhamos cada permissão e a sua
        única finalidade.
      </p>

      <h3>Informações Básicas do Perfil Google</h3>
      <p>
        <strong>Dados:</strong> O seu nome, endereço de e-mail e foto de perfil.
      </p>
      <p>
        <strong>Finalidade:</strong> Unicamente para identificar a sua conta no
        nosso sistema, permitir a comunicação de suporte e personalizar a sua
        experiência de utilizador.
      </p>

      <h3>Dados Acedidos via APIs do Google</h3>

      {/* NOVO BLOCO ADICIONADO ABAIXO */}
      <h4>Google Docs (`.../auth/documents.readonly` scope)</h4>
      <p>
        <strong>Permissão Solicitada:</strong> Acesso de{' '}
        <strong>apenas leitura</strong> aos seus documentos do Google Docs.
      </p>
      <p>
        <strong>Finalidade Específica:</strong> Esta permissão é usada
        unicamente para{' '}
        <strong>
          ler o conteúdo de documentos específicos que servem como template ou
          fonte de dados
        </strong>{' '}
        para as suas automações. A nossa aplicação{' '}
        <strong>NÃO PODE editar, apagar ou criar</strong> novos documentos com
        esta permissão.
      </p>
      {/* FIM DO NOVO BLOCO */}

      <h4>Google Drive (`.../auth/drive.file` scope)</h4>
      <p>
        <strong>Permissão Solicitada:</strong> Acesso para criar novos ficheiros
        e pastas no seu Google Drive.
      </p>
      <p>
        <strong>Finalidade Específica:</strong> Esta permissão é usada
        exclusivamente para <strong>salvar os resultados</strong> gerados pelas
        suas automações (como documentos de texto ou relatórios) diretamente no
        seu Google Drive. A nossa aplicação{' '}
        <strong>
          NÃO TEM permissão para ver, editar ou apagar os seus ficheiros e
          pastas existentes
        </strong>{' '}
        que não foram criados por ela.
      </p>

      <h4>Google Sheets (`.../auth/spreadsheets` scope)</h4>
      <p>
        <strong>Permissão Solicitada:</strong> Visualizar e editar as suas
        planilhas do Google Sheets.
      </p>
      <p>
        <strong>Finalidade Específica:</strong> Usamos esta permissão para duas
        tarefas essenciais definidas por si: 1) <strong>Ler dados</strong> de
        uma planilha específica que serve como fonte de informação para uma
        automação. 2){' '}
        <strong>Adicionar novas linhas ou atualizar células</strong> nessa mesma
        planilha com os resultados da automação. O nosso serviço{' '}
        <strong>não apaga</strong> as suas planilhas ou o seu conteúdo.
      </p>

      <h4>Gmail (`.../auth/gmail.readonly` scope)</h4>
      <p>
        <strong>Permissão Solicitada:</strong> Acesso de{' '}
        <strong>apenas leitura</strong> aos seus e-mails.
      </p>
      <p>
        <strong>Finalidade Específica:</strong> Esta permissão é usada
        unicamente para <strong>ler o conteúdo de e-mails específicos</strong>{' '}
        que servem como gatilho ou fonte de dados para as suas automações (ex:
        extrair informação de um e-mail de notificação para iniciar um fluxo de
        trabalho). A nossa aplicação{' '}
        <strong>NÃO PODE enviar, apagar ou modificar os seus e-mails</strong>.
      </p>

      <h2>2. Uso das Informações</h2>
      {/* ... o resto do ficheiro continua igual ... */}
      <p>
        As informações acedidas são usadas estritamente para os fins descritos
        acima, ou seja, para operar os Serviços de automação que você
        proativamente configura.
      </p>

      <h2>3. Conformidade com a Política de Dados do Google</h2>
      <p>
        O uso e a transferência de informações recebidas das APIs do Google para
        qualquer outro aplicativo aderirão à Política de Dados do Usuário dos
        Serviços de API do Google, incluindo os Requisitos de Uso Limitado.
      </p>

      <h2>4. Compartilhamento e Segurança de Informações</h2>
      <p>
        Nós não vendemos, alugamos ou compartilhamos as suas informações
        pessoais ou os dados acedidos das suas contas Google com terceiros.
        Empregamos medidas de segurança razoáveis para proteger os seus dados,
        embora nenhum método online seja 100% seguro.
      </p>

      <h2>5. Seus Direitos e Controle Total</h2>
      <p>
        Você mantém o controle total sobre os seus dados. A qualquer momento,
        você pode revogar o nosso acesso à sua Conta Google através da página de
        configurações de segurança do Google:{' '}
        <a
          href="https://myaccount.google.com/permissions"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://myaccount.google.com/permissions
        </a>
        . Se desejar que os dados de perfil que armazenamos (nome e e-mail)
        sejam apagados, entre em contato connosco.
      </p>

      <h2>6. Contato</h2>
      <p>
        Se tiver alguma dúvida sobre esta Política de Privacidade, entre em
        contato pelo e-mail: <strong>projectlumas@gmail.com</strong>
      </p>
    </div>
  </div>
);

export default PrivacyPolicy;
