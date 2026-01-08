import { Meta } from '@/layout/Meta';
import { Section } from '@/layout/Section';
import { PageLayout } from '@/templates/PageLayout';

const About = () => (
  <PageLayout
    meta={
      <Meta
        title="Sobre Nós - Lumas Projects"
        description="Conheça a história e a missão da Lumas Projects em nossa jornada para revolucionar a automação de processos."
      />
    }
  >
    {/* --- Seção do Cabeçalho da Página --- */}
    <Section yPadding="pt-20 pb-12 text-center">
      <h1 className="text-4xl font-bold text-primary-dark md:text-5xl">
        Movidos por Eficiência, Guiados por Dados.
      </h1>
      <p className="mx-auto mt-4 max-w-2xl text-xl">
        Acreditamos que a automação não é sobre substituir pessoas, mas sim
        sobre libertá-las para que possam focar no que é verdadeiramente
        importante.
      </p>
    </Section>

    {/* --- Seção de Imagem e Missão --- */}
    <Section>
      <img
        src="/assets/images/about-us-placeholder.jpg"
        alt="Equipe da Lumas Projects em uma reunião de planejamento"
        className="w-full rounded-lg"
      />
      <div className="prose prose-lg mx-auto mt-12 max-w-screen-md text-justify">
        <h2>Nossa Missão</h2>
        <p>
          Nossa missão na Lumas Projects é democratizar o acesso à automação
          inteligente para empresas de todos os portes. Nós criamos soluções
          personalizadas que não apenas otimizam processos e reduzem custos, mas
          também fornecem clareza e insights através de dados, permitindo que
          nossos clientes tomem decisões mais estratégicas e cresçam de forma
          sustentável.
        </p>
        <p>
          Começamos com a visão de que a tecnologia deveria ser uma aliada, não
          uma barreira. Cada projeto que assumimos é uma parceria, onde
          mergulhamos na realidade do cliente para construir uma solução que
          realmente faça a diferença no seu dia a dia.
        </p>
      </div>
    </Section>

    {/* --- Seção da Equipe --- */}
    <Section yPadding="py-20">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900">Nossa Equipe</h2>
        <p className="mt-2 text-xl">O talento por trás da nossa tecnologia.</p>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
        {/* Card do Fundador/Membro 1 */}
        <div className="text-center">
          <img
            src="/assets/images/avatar-placeholder.png"
            alt="Foto do Fundador 1"
            className="mx-auto size-40 rounded-full object-cover"
          />
          <h3 className="mt-4 text-2xl font-bold text-primary-dark">
            Seu Nome
          </h3>
          <p className="text-gray-600">Fundador & Especialista em Automação</p>
          <p className="mt-2 text-sm">
            Aqui você pode adicionar uma breve biografia sobre o fundador ou
            membro da equipe, destacando sua experiência e paixão pela área.
          </p>
        </div>

        {/* Card do Fundador/Membro 2 (opcional) */}
        <div className="text-center">
          <img
            src="/assets/images/avatar-placeholder.png"
            alt="Foto do Fundador 2"
            className="mx-auto size-40 rounded-full object-cover"
          />
          <h3 className="mt-4 text-2xl font-bold text-primary-dark">
            Nome do Sócio
          </h3>
          <p className="text-gray-600">Co-fundador & Desenvolvedor</p>
          <p className="mt-2 text-sm">
            Uma breve biografia sobre o segundo membro da equipe, complementando
            as habilidades e a visão da empresa.
          </p>
        </div>
      </div>
    </Section>
  </PageLayout>
);

export default About;
