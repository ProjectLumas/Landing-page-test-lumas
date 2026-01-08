import className from 'classnames';
import { useRouter } from 'next/router';

import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

type IVerticalFeatureRowProps = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  reverse?: boolean;
};

const VerticalFeatureRow = (props: IVerticalFeatureRowProps) => {
  const { ref, isIntersecting } = useIntersectionObserver({ threshold: 0.4 });

  const verticalFeatureClass = className(
    'mt-20',
    'flex',
    'flex-wrap',
    'items-center',
    'transition-all',
    'duration-700',
    'ease-out',
    {
      'flex-row-reverse': props.reverse,
      'opacity-0 translate-y-8': !isIntersecting,
      'opacity-100 translate-y-0': isIntersecting,
    },
  );

  const router = useRouter();

  return (
    <div ref={ref} className={verticalFeatureClass}>
      <div className="w-full text-center sm:w-1/2 sm:px-6">
        <h3 className="text-3xl font-semibold text-gray-900">{props.title}</h3>
        <div className="mt-6 text-xl leading-9">{props.description}</div>
      </div>

      <div className="w-full p-6 sm:w-1/2">
        <img src={`${router.basePath}${props.image}`} alt={props.imageAlt} />
      </div>
    </div>
  );
};

export { VerticalFeatureRow };
