import Link from 'next/link';

import { Background } from '../background/Background';
import { Button } from '../button/Button';
import { HeroOneButton } from '../hero/HeroOneButton';
import { Section } from '../layout/Section';
import { NavbarTwoColumns } from '../navigation/NavbarTwoColumns';
import { Logo } from './Logo';

const Hero = () => (
  <Background color="bg-gradient-to-r from-neutral-100 to-gray-100">
    <Section yPadding="py-6">
      <NavbarTwoColumns logo={<Logo xl />}>
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/about">Sobre Nós</Link>
        </li>
        <li>
          <Link href="/pricing">Preços</Link>
        </li>
      </NavbarTwoColumns>
    </Section>

    <Section yPadding="pt-20 pb-32">
      <HeroOneButton
        title={
          <>
            {'Transforme seu Negócio com\n'}
            <span className="text-primary-dark">Automação Inteligente</span>
          </>
        }
        description="Construímos soluções que otimizam seus processos e impulsionam o crescimento da sua empresa."
        button={
          <Link href="https://app.lumasprojects.com/signup">
            {' '}
            {/* Exemplo de link para o trial */}
            <Button xl>Otimize seus processos de graça</Button>
          </Link>
        }
      />
    </Section>
  </Background>
);

export { Hero };
