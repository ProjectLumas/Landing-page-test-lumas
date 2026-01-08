import { useRouter } from 'next/router';

import { AppConfig } from '../utils/AppConfig';

type ILogoProps = {
  xl?: boolean;
};

const Logo = (props: ILogoProps) => {
  const router = useRouter();
  const fontStyle = props.xl
    ? 'font-semibold text-3xl'
    : 'font-semibold text-xl';

  return (
    <span className={`inline-flex items-center text-primary-dark ${fontStyle}`}>
      <img
        src={`${router.basePath}/assets/images/logo-lumas.svg`}
        alt="Lumas Projects Logo"
        style={{ height: props.xl ? '44px' : '32px', marginRight: '0.5rem' }}
      />
      {AppConfig.site_name}
    </span>
  );
};

export { Logo };
