import { Meta } from '../layout/Meta';
import { AppConfig } from '../utils/AppConfig';
import { Banner } from './Banner';
import { Clients } from './Clients';
import { Footer } from './Footer';
import { Hero } from './Hero';
import { VerticalFeatures } from './VerticalFeatures';
import { VideoSection } from './VideoSection';

const Base = () => (
  <div className="font-sans text-gray-600 antialiased">
    <Meta title={AppConfig.title} description={AppConfig.description} />
    <Hero />
    <Clients />
    <VerticalFeatures />
    <VideoSection />
    <Banner />
    <Footer />
  </div>
);

export { Base };
