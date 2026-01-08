import { VerticalFeatureRow } from '../feature/VerticalFeatureRow';
import { Section } from '../layout/Section';

const VerticalFeatures = () => (
  <Section
    title="Sua Jornada para a Eficiência Começa Aqui"
    description="Descubra como nossas soluções de automação podem destravar o verdadeiro potencial do seu negócio, otimizando tarefas e gerando insights valiosos."
  >
    <VerticalFeatureRow
      title="Reduza Custos e Aumente a Produtividade"
      description="Automatize tarefas manuais e repetitivas, liberando sua equipe para focar no que realmente importa: a estratégia e o crescimento do seu negócio. Menos tempo em planilhas, mais tempo inovando."
      image="/assets/images/feature.svg"
      imageAlt="Gráfico de barras ilustrando o aumento da produtividade"
    />
    <VerticalFeatureRow
      title="Decisões Inteligentes Baseadas em Dados"
      description="Transforme dados brutos em dashboards intuitivos e relatórios claros. Com informações centralizadas e em tempo real, você terá o poder de tomar decisões mais rápidas e assertivas."
      image="/assets/images/feature2.svg"
      imageAlt="Ilustração de uma pessoa analisando dashboards e gráficos"
      reverse
    />
    <VerticalFeatureRow
      title="Plataforma Conectada e Escalável"
      description="Nossas soluções se integram perfeitamente com as ferramentas que você já utiliza, como n8n, planilhas e CRMs. Comece pequeno e escale sem limites, com uma arquitetura que cresce junto com sua empresa."
      image="/assets/images/feature3.svg"
      imageAlt="Diagrama mostrando a conexão entre diferentes aplicativos e serviços"
    />
  </Section>
);

export { VerticalFeatures };
