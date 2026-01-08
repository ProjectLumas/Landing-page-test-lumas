import className from 'classnames';

import { Button } from '@/button/Button';

type IPricingCardProps = {
  name: string;
  price: string;
  description: string;
  features: string[];
  isMostPopular?: boolean;
};

const PricingCard = (props: IPricingCardProps) => {
  const cardClass = className(
    'p-8',
    'rounded-lg',
    'border',
    'flex',
    'flex-col',
    {
      'border-primary-light ring-2 ring-primary-light': props.isMostPopular,
      'border-gray-300': !props.isMostPopular,
    },
  );

  return (
    <div className={cardClass}>
      <h3 className="text-2xl font-bold text-primary-dark">{props.name}</h3>
      <p className="mt-4 text-4xl font-extrabold text-gray-900">
        {props.price}
        <span className="text-lg font-medium text-gray-500"> /mês</span>
      </p>
      <p className="mt-4 text-gray-600">{props.description}</p>
      <ul className="mt-8 space-y-4 text-gray-700">
        {props.features.map((feature) => (
          <li key={feature} className="flex items-center">
            <svg
              className="mr-3 size-6 text-green-500"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-8">
        <a href="https://app.lumasprojects.com/signup">
          <Button>Começar Agora</Button>
        </a>
      </div>
    </div>
  );
};

export { PricingCard };
