import type { ReactNode } from 'react';

type ITestimonialProps = {
  text: ReactNode;
  author: {
    name: string;
    role: string;
    avatar: string; // Caminho para a imagem do autor
  };
};

const Testimonial = (props: ITestimonialProps) => (
  <div className="flex flex-col items-center text-center">
    <blockquote className="text-xl italic text-gray-700 md:text-2xl">
      &ldquo;{props.text}&rdquo;
    </blockquote>
    <div className="mt-6 flex items-center">
      <img
        src={props.author.avatar}
        alt={props.author.name}
        className="mr-4 size-16 rounded-full object-cover"
      />
      <div>
        <div className="font-bold text-primary-dark">{props.author.name}</div>
        <div className="text-sm text-gray-600">{props.author.role}</div>
      </div>
    </div>
  </div>
);

export { Testimonial };
