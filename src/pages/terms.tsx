import { Meta } from '../layout/Meta';

const TermsOfService = () => (
  <div className="font-sans text-gray-800 antialiased">
    <Meta
      title="Termos de Serviço - Lumas Projects"
      description="Consulte nossos Termos de Serviço que regem o uso de nossos serviços de automação."
    />
    <div className="prose prose-lg mx-auto max-w-screen-lg p-8">
      <h1>Termos de Serviço</h1>
      <p>
        <em>Última atualização: 29 de Julho de 2025</em>
      </p>
      <p>
        Bem-vindo à <strong>Lumas Projects</strong>! Estes termos e condições
        descrevem as regras para o uso dos serviços de automação oferecidos
        através do nosso site, lumasprojects.com.
      </p>
      <p>
        Ao aceder e utilizar os nossos serviços, presumimos que você aceita
        estes termos na sua totalidade. Não continue a usar a Lumas Projects se
        não concordar com todos os termos aqui declarados.
      </p>

      <h2>1. Descrição do Serviço</h2>
      <p>
        A <strong>Lumas Projects</strong> (“nós”, “Serviço”) fornece uma
        plataforma de automação de fluxos de trabalho (workflows) que se conecta
        com serviços de terceiros, incluindo as APIs da Google, para executar
        tarefas conforme configurado pelo utilizador (“você”).
      </p>

      <h2>2. Responsabilidades do Utilizador</h2>
      <p>Ao utilizar o nosso Serviço, você concorda que:</p>
      <ul>
        <li>
          É o único responsável pela configuração dos seus fluxos de trabalho e
          pela exatidão dos dados que fornece.
        </li>
        <li>
          Não utilizará o nosso Serviço para qualquer finalidade ilegal ou não
          autorizada.
        </li>
        <li>
          É responsável por manter a segurança da sua conta e por todas as
          atividades que ocorrem sob a mesma.
        </li>
        <li>
          Entende que para o Serviço funcionar, precisará de nos conceder acesso
          a certas permissões nas suas contas de terceiros (como a Google),
          conforme detalhado na nossa Política de Privacidade.
        </li>
      </ul>

      <h2>3. Limitação de Responsabilidade</h2>
      <p>
        O nosso Serviço é fornecido “como está”. Embora nos esforcemos para
        garantir a máxima fiabilidade, não garantimos que o serviço será
        ininterrupto, 100% seguro ou livre de erros. Na máxima extensão
        permitida pela lei, a <strong>Lumas Projects</strong> não será
        responsável por quaisquer perdas ou danos diretos ou indiretos
        resultantes do uso do nosso Serviço.
      </p>

      <h2>4. Modificações no Serviço e Encerramento</h2>
      <p>
        Reservamo-nos o direito de modificar ou descontinuar o Serviço (ou
        qualquer parte dele) a qualquer momento. Também nos reservamos o direito
        de suspender ou encerrar a sua conta se você violar estes Termos de
        Serviço. Você pode deixar de usar o nosso Serviço a qualquer momento.
      </p>

      <h2>5. Propriedade Intelectual</h2>
      <p>
        Todo o conteúdo original do nosso site e a nossa tecnologia são
        propriedade da <strong>Lumas Projects</strong>. O conteúdo que você
        processa ou gera através das suas automações permanece sua propriedade.
      </p>

      <h2>6. Contato</h2>
      <p>
        Para qualquer questão relacionada a estes Termos de Serviço, por favor,
        entre em contato conosco pelo e-mail:{' '}
        <strong>projectlumas@gmail.com</strong>
      </p>
    </div>
  </div>
);

export default TermsOfService;
