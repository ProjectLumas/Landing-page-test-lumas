import className from 'classnames';
import { useState } from 'react';

import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { Section } from '@/layout/Section';

const VideoSection = () => {
  const [playVideo, setPlayVideo] = useState(false);
  const { ref, isIntersecting } = useIntersectionObserver({ threshold: 0.4 });

  const sectionClass = className('transition-all', 'duration-700', 'ease-out', {
    'opacity-0 translate-y-8': !isIntersecting,
    'opacity-100 translate-y-0': isIntersecting,
  });

  return (
    <div ref={ref} className={sectionClass}>
      <Section
        title="Veja como a Lumas pode transformar seu negócio"
        description="Em menos de 2 minutos, descubra como nossas soluções de automação geram resultados reais."
      >
        <div
          className="relative mt-12 h-80 w-full cursor-pointer rounded-lg bg-cover bg-center shadow-lg"
          style={{
            backgroundImage: "url('/assets/images/video-placeholder-bg.jpg')",
          }}
          onClick={() => setPlayVideo(true)}
          onKeyPress={() => setPlayVideo(true)}
          role="button"
          tabIndex={0}
        >
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <div className="flex size-20 items-center justify-center rounded-full bg-white/80 transition-transform duration-300 hover:scale-110">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-10 text-primary-dark"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M7 4v16l13 -8z" />
              </svg>
            </div>
          </div>
        </div>

        {playVideo && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
            onClick={() => setPlayVideo(false)}
            onKeyPress={() => setPlayVideo(false)}
            role="button"
            tabIndex={0}
          >
            <div
              className="relative w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
              onKeyPress={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
            >
              <button
                className="absolute -top-10 right-0 text-3xl font-bold text-white"
                onClick={() => setPlayVideo(false)}
                aria-label="Fechar vídeo"
              >
                ×
              </button>
              <div className="aspect-video">
                <iframe
                  className="size-full"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        )}
      </Section>
    </div>
  );
};

export { VideoSection };
