import { PricingCard } from '@/components/PricingCard';
import { Meta } from '@/layout/Meta';
import { Section } from '@/layout/Section';
import { PageLayout } from '@/templates/PageLayout';

const Pricing = () => (
  <PageLayout
    meta={
      <Meta
        title="Preços - Lumas Projects"
        description="Planos e preços flexíveis para automação de processos. Encontre a solução ideal para o tamanho da sua empresa."
      />
    }
  >
    <Section yPadding="py-20">
      {/* --- Cabeçalho da Página de Preços --- */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-primary-dark md:text-5xl">
          Encontre o plano perfeito para você
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-xl">
          Planos transparentes e flexíveis que crescem junto com o seu negócio.
          Sem taxas ocultas.
        </p>
      </div>

      {/* --- Tabela de Preços --- */}
      <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
        {/* Card do Plano Básico */}
        <PricingCard
          name="Básico"
          price="R$ XX"
          description="Ideal para freelancers e pequenas empresas começando a automatizar."
          features={[
            'Até 10 Workflows',
            '1.000 Execuções/mês',
            'Suporte via Email',
            'Conectores Padrão',
          ]}
        />

        {/* Card do Plano Profissional (Mais Popular) */}
        <PricingCard
          name="Profissional"
          price="R$ XXX"
          description="A escolha da maioria para empresas em crescimento que buscam escalar."
          features={[
            'Workflows Ilimitados',
            '10.000 Execuções/mês',
            'Suporte Prioritário',
            'Conectores Premium',
            '1 hora de consultoria',
          ]}
          isMostPopular={true}
        />

        {/* Card do Plano Enterprise */}
        <PricingCard
          name="Enterprise"
          price="Custom"
          description="Soluções sob medida para grandes equipes com necessidades complexas."
          features={[
            'Tudo do Profissional',
            'Execuções Customizadas',
            'Gerente de Conta Dedicado',
            'SLA de Uptime',
            'Segurança Avançada',
          ]}
        />
      </div>
    </Section>
  </PageLayout>
);

export default Pricing;
