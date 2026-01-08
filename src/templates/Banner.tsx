import className from 'classnames';
import Link from 'next/link';

import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

import { Button } from '../button/Button';
import { CTABanner } from '../cta/CTABanner';
import { Section } from '../layout/Section';

const Banner = () => {
  const { ref, isIntersecting } = useIntersectionObserver({ threshold: 0.4 });

  const sectionClass = className('transition-all', 'duration-700', 'ease-out', {
    'opacity-0 translate-y-8': !isIntersecting,
    'opacity-100 translate-y-0': isIntersecting,
  });

  return (
    <div ref={ref} className={sectionClass}>
      <Section>
        <CTABanner
          title="Pronto para levar sua empresa para o próximo nível?"
          subtitle="Descubra a solução ideal para suas necessidades."
          button={
            <Link href="/pricing">
              <Button>Ver Planos e Preços</Button>
            </Link>
          }
        />
      </Section>
    </div>
  );
};

export { Banner };
