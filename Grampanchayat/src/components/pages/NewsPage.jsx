import PageHero from '../PageHero';
import News from '../News';
import newsHeroImage from '../../images/IMG-20251112-WA0024.jpg';

const NewsPage = () => {
  return (
    <div>
      <PageHero 
        title="न्युज/अपडेट्स" 
        subtitle="माहिती"
        image={newsHeroImage}
      />
      <News />
    </div>
  );
};

export default NewsPage;

