import PageHero from '../PageHero';
import aboutHeroImage from '../../images/IMG-20251112-WA0001.jpg';
import agricultureHeroImage from '../../images/IMG-20251112-WA0002.jpg';
import contactHeroImage from '../../images/IMG-20251112-WA0005.jpg';
import healthHeroImage from '../../images/IMG-20251112-WA0023.jpg';
import newsHeroImage from '../../images/IMG-20251112-WA0024.jpg';
import noticeHeroImage from '../../images/IMG-20251112-WA0025.jpg';
import savingsHeroImage from '../../images/IMG-20251112-WA0026.jpg';
import schemesHeroImage from '../../images/IMG-20251112-WA0027.jpg';
import schoolHeroImage from '../../images/IMG-20251112-WA0028.jpg';
import templeImage from '../../images/mandir.jpg';
import tourismImage from '../../images/paryatan.jpg';
import awardsImage from '../../images/puraskar.jpg';

const GalleryPage = () => {
  const images = [
    { id: 'about', src: aboutHeroImage, alt: 'आमच्याबद्दल विभाग' },
    { id: 'agri', src: agricultureHeroImage, alt: 'शेती व गाव माहिती' },
    { id: 'contact', src: contactHeroImage, alt: 'संपर्क विभाग' },
    { id: 'health', src: healthHeroImage, alt: 'आरोग्य सेवा' },
    { id: 'news', src: newsHeroImage, alt: 'न्युज / अपडेट्स' },
    { id: 'notice', src: noticeHeroImage, alt: 'सूचना फलक' },
    { id: 'savings', src: savingsHeroImage, alt: 'बचत गट' },
    { id: 'schemes', src: schemesHeroImage, alt: 'लोकप्रिय योजना' },
    { id: 'school', src: schoolHeroImage, alt: 'शाळा' },
    { id: 'temple', src: templeImage, alt: 'मंदिर विभाग' },
    { id: 'tourism', src: tourismImage, alt: 'पर्यटन स्थळ' },
    { id: 'awards', src: awardsImage, alt: 'पुरस्कार / यशोगाथा' },
  ];

  return (
    <div>
      <PageHero 
        title="फोटो गॅलरी" 
        subtitle="माहिती"
        image={schemesHeroImage}
      />
      <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Dotted Line */}
          <div className="flex justify-center mb-4">
            <div className="w-32 border-t-2 border-dotted border-gray-400"></div>
          </div>

          {/* Sub-heading */}
          <p className="text-sm text-gray-500 text-center mb-2">माहिती</p>

          {/* Main Heading */}
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-teal-800">
            फोटो गॅलरी
          </h2>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {images.map((image) => (
              <div
                key={image.id}
                className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-[300px] object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
    </div>
  );
};

export default GalleryPage;

