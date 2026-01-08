import Link from 'next/link';
import type { ReactNode } from 'react';

import { Background } from '../background/Background';
import { Section } from '../layout/Section';
import { NavbarTwoColumns } from '../navigation/NavbarTwoColumns';
import { Footer } from './Footer';
import { Logo } from './Logo';

type IPageLayoutProps = {
  meta: ReactNode;
  children: ReactNode;
};

const PageLayout = (props: IPageLayoutProps) => (
  <div className="font-sans text-gray-600 antialiased">
    {props.meta}
    <Background color="bg-neutral-100">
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
    </Background>
    <main>{props.children}</main>
    <Footer />
  </div>
);

export { PageLayout };
