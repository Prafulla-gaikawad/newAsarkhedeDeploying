import PageHero from '../PageHero';
import NoticeBoard from '../NoticeBoard';
import noticeBoardHeroImage from '../../images/IMG-20251112-WA0025.jpg';

const NoticeBoardPage = () => {
  return (
    <div>
      <PageHero 
        title="सूचना फलक" 
        subtitle="माहिती"
        image={noticeBoardHeroImage}
      />
      <NoticeBoard />
    </div>
  );
};

export default NoticeBoardPage;

