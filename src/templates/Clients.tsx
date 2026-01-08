import className from 'classnames';

import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { Section } from '@/layout/Section';
import { Testimonial } from '@/testimonial/Testimonial';

const Clients = () => {
  const { ref, isIntersecting } = useIntersectionObserver({ threshold: 0.4 });

  const sectionClass = className('transition-all', 'duration-700', 'ease-out', {
    'opacity-0 translate-y-8': !isIntersecting,
    'opacity-100 translate-y-0': isIntersecting,
  });

  return (
    <div ref={ref} className={sectionClass}>
      <Section
        title="O que nossos clientes dizem"
        description="Resultados reais de empresas que transformaram seus processos com a Lumas Projects."
      >
        <Testimonial
          text="Trabalhar com a Lumas Projects foi um divisor de águas. A automação que eles implementaram economizou centenas de horas do nosso time e nos permitiu focar na criação de conteúdo, que é o nosso core business."
          author={{
            name: 'Nome do Cliente',
            role: 'CEO / Fundador da Empresa Cliente',
            avatar: '/assets/images/client-avatar.png',
          }}
        />
      </Section>
    </div>
  );
};

export { Clients };
