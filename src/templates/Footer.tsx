import Link from 'next/link';

import { Background } from '../background/Background';
import { FooterCopyright } from '../footer/FooterCopyright';
import { Section } from '../layout/Section';
import { Logo } from './Logo';

const Footer = () => (
  <Background color="bg-neutral-100">
    <Section>
      <div className="mx-auto max-w-screen-lg">
        <div className="grid grid-cols-1 gap-8 border-t border-gray-200 py-12 md:grid-cols-4">
          <div className="col-span-1 md:col-span-2">
            <Logo />
            <p className="mt-4 text-sm text-gray-600">
              Automatize seus processos e impulsione seus resultados com a Lumas
              Projects.
            </p>
          </div>

          <div className="col-span-1 md:col-span-1">
            <div className="font-bold text-gray-900">Produto</div>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-gray-600 hover:text-primary-dark"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="text-gray-600 hover:text-primary-dark"
                >
                  Preços
                </Link>
              </li>
              <li>
                <Link
                  href="/"
                  className="text-gray-600 hover:text-primary-dark"
                >
                  Segurança
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-1">
            <div className="font-bold text-gray-900">Empresa</div>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-gray-600 hover:text-primary-dark"
                >
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link
                  href="/"
                  className="text-gray-600 hover:text-primary-dark"
                >
                  Contato
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-gray-600 hover:text-primary-dark"
                >
                  Privacidade
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-gray-600 hover:text-primary-dark"
                >
                  Termos de Serviço
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 text-sm">
          <FooterCopyright />
        </div>
      </div>
    </Section>
  </Background>
);

export { Footer };
