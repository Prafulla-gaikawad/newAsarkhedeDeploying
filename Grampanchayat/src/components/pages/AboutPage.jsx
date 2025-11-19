import PageHero from '../PageHero';
import About from '../About';
import Leadership from '../Leadership';
import aboutHeroImage from '../../images/IMG-20251112-WA0001.jpg';

const AboutPage = () => {
  return (
    <div>
      <PageHero 
        title="आमच्याबद्दल" 
        subtitle="माहिती"
        image={aboutHeroImage}
      />
      <About />
      <Leadership />
    </div>
  );
};

export default AboutPage;

