import PageHero from '../PageHero';
import Awards from '../Awards';
import awardsHeroImage from '../../images/puraskar.jpg';

const AwardsPage = () => {
  return (
    <div>
      <PageHero 
        title="पुरस्कार / यशोगाथा" 
        subtitle="माहिती"
        image={awardsHeroImage}
      />
      <Awards />
    </div>
  );
};

export default AwardsPage;

