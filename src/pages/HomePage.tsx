import { SEOHead } from '../components/common/SEOHead';
import { HeroSection } from '../components/home/HeroSection';
import { CompanyIntro } from '../components/home/CompanyIntro';
import { ServicesGrid } from '../components/home/ServicesGrid';
import { HowItWorks } from '../components/home/HowItWorks';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { FeaturedPrograms } from '../components/home/FeaturedPrograms';
import { VijayanagarCollegesSection } from '../components/home/VijayanagarCollegesSection';
import { CareerGuidanceCTA } from '../components/home/CareerGuidanceCTA';
import { NewsPreview } from '../components/home/NewsPreview';
import { FinalCTA } from '../components/home/FinalCTA';
import { InfiniteMarquee } from '../components/common/InfiniteMarquee';

const HOME_FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How do I find and apply for the best college near Vijayanagar, Bangalore?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Talent Path Solutions provides personalized college admission counseling right in Vijayanagar, Bangalore. We evaluate your academic background, preferred career path, and budget to connect you with top UGC, NAAC, and AICTE accredited colleges near Vijayanagar and across Bengaluru with direct admission guidance."
      }
    },
    {
      "@type": "Question",
      "name": "Which degree courses are available for admission near Vijayanagar?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Through our advisory center, students can secure admissions into premier Undergraduate programs (BBA, BCA, B.Com, BA, B.Sc) and Postgraduate programs (MBA, MCA, M.Com, MA, M.Sc), as well as SSLC (10th) and PUC (12th) fast-track board completions and UGC-DEB approved flexible distance degrees."
      }
    },
    {
      "@type": "Question",
      "name": "Can working professionals in West Bangalore take up flexible distance degrees?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! We specialize in UGC-DEB recognized online and distance education degrees with weekend classes and flexible exam schedules, allowing working professionals in Vijayanagar and surrounding areas to upgrade their qualifications without interrupting their careers."
      }
    },
    {
      "@type": "Question",
      "name": "Where is Talent Path Solutions located in Vijayanagar?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Our educational advisory center is conveniently located near Vijayanagar Metro Station on Chord Road, Bengaluru (Pincode: 560040), making it effortlessly accessible by metro, bus, and road from Rajajinagar, Nagarabhavi, and Basaveshwaranagar."
      }
    }
  ]
};

export const HomePage = () => {
  return (
    <>
      <SEOHead
        title="Best College Admissions & Degree Programs near Vijayanagar, Bangalore"
        description="Looking for the best college near Vijayanagar, Bangalore? Talent Path Solutions provides trusted admission guidance for accredited UG/PG degrees (BBA, BCA, B.Com, MBA, MCA), SSLC & PUC completion, and flexible distance education."
        path="/"
        keywords="best college near vijayanagar, best colleges near vijayanagar bangalore, top degree colleges in vijayanagar, college admissions near vijayanagar, bba colleges near vijayanagar, bca colleges near vijayanagar, bcom colleges near vijayanagar, mba colleges near vijayanagar, sslc puc coaching vijayanagar"
        schema={HOME_FAQ_SCHEMA}
      />
      
      <HeroSection />
      <InfiniteMarquee className="border-t-0 shadow-sm" />
      <CompanyIntro />
      <ServicesGrid />
      <HowItWorks />
      <WhyChooseUs />
      <FeaturedPrograms />
      <VijayanagarCollegesSection />
      <CareerGuidanceCTA />
      <NewsPreview />
      <FinalCTA />
    </>
  );
};
