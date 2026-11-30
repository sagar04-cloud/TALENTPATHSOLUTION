import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  MapPin, 
  CheckCircle2, 
  ArrowRight, 
  HelpCircle, 
  ChevronDown, 
  Sparkles,
  Award,
  PhoneCall
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { COMPANY_CONFIG } from '../../config/company';
import { SpotlightCard } from '../common/SpotlightCard';

const VIJAYANAGAR_AREAS = [
  'Vijayanagar',
  'Rajajinagar',
  'Basaveshwaranagar',
  'Nagarabhavi',
  'Chandra Layout',
  'Magadi Road',
  'RPC Layout',
  'West Bengaluru'
];

const VIJAYANAGAR_FAQS = [
  {
    q: "How do I find and apply for the best college near Vijayanagar, Bangalore?",
    a: "Talent Path Solutions provides personalized college admission counseling right in Vijayanagar, Bangalore. We evaluate your academic background, preferred career path, and budget to connect you with top UGC, NAAC, and AICTE accredited colleges near Vijayanagar and across Bengaluru with direct admission guidance."
  },
  {
    q: "Which degree courses are available for admission near Vijayanagar?",
    a: "Through our advisory center, students can secure admissions into premier Undergraduate programs (BBA, BCA, B.Com, BA, B.Sc) and Postgraduate programs (MBA, MCA, M.Com, MA, M.Sc), as well as SSLC (10th) and PUC (12th) fast-track board completions and UGC-DEB approved flexible distance degrees."
  },
  {
    q: "Can working professionals in West Bangalore take up flexible distance degrees?",
    a: "Yes! We specialize in UGC-DEB recognized online and distance education degrees with weekend classes and flexible exam schedules, allowing working professionals in Vijayanagar and surrounding areas to upgrade their qualifications without interrupting their careers."
  },
  {
    q: "Where is Talent Path Solutions located in Vijayanagar?",
    a: "Our educational advisory center is conveniently located near Vijayanagar Metro Station on Chord Road, Bengaluru (Pincode: 560040), making it effortlessly accessible by metro, bus, and road from Rajajinagar, Nagarabhavi, and Basaveshwaranagar."
  }
];

export const VijayanagarCollegesSection = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section className="py-20 lg:py-28 bg-white border-b border-slate-100 relative overflow-hidden">
      {/* Decorative ambient background glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-left space-y-4 max-w-3xl mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-brand-blueLight text-brand-blue text-xs font-bold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-brand-blue" />
            <span>Local Education Hub • Vijayanagar, Bengaluru</span>
          </div>

          <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-brand-darkText tracking-tight leading-tight">
            Looking for the <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-indigo-600">Best College Near Vijayanagar?</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
            Your trusted gateway to accredited colleges, degree courses, and competitive career pathways in West Bengaluru. We assist students and working professionals in Vijayanagar, Rajajinagar, and Nagarabhavi with 100% verified admissions, course counseling, and flexible study options.
          </p>

          {/* Area Tags */}
          <div className="flex flex-wrap items-center gap-1.5 pt-2">
            <span className="text-xs font-bold text-slate-400 mr-1">Covering Localities:</span>
            {VIJAYANAGAR_AREAS.map((area) => (
              <span
                key={area}
                className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-semibold border border-slate-200/60"
              >
                {area}
              </span>
            ))}
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left mb-16">
          
          <SpotlightCard className="bg-slate-50/70 rounded-3xl p-7 border border-slate-200/70 hover:shadow-soft-lg transition-all flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-blue text-white flex items-center justify-center shadow-md">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-black text-xl text-brand-darkText">
                UG Degree College Admissions
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Direct guidance for Bachelor of Business Administration (BBA), Computer Applications (BCA), Commerce (B.Com), and Science (B.Sc) in leading colleges near Vijayanagar and central Bangalore.
              </p>
              <ul className="space-y-2 text-xs text-slate-700 pt-2 border-t border-slate-200/60">
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2 shrink-0" /> Bangalore University & autonomous affiliations</li>
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2 shrink-0" /> Merit & management quota seat support</li>
              </ul>
            </div>
            <Link
              to="/courses"
              className="mt-6 inline-flex items-center text-xs font-bold text-brand-blue hover:text-brand-blueHover group"
            >
              <span>Explore UG Programs</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          </SpotlightCard>

          <SpotlightCard className="bg-slate-50/70 rounded-3xl p-7 border border-slate-200/70 hover:shadow-soft-lg transition-all flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-black text-xl text-brand-darkText">
                Master's & PG College Pathways
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Advance your profile with MBA (Finance, Marketing, HR, Business Analytics), MCA, and M.Com admissions in top business schools accessible within 15–30 minutes of Vijayanagar.
              </p>
              <ul className="space-y-2 text-xs text-slate-700 pt-2 border-t border-slate-200/60">
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2 shrink-0" /> AICTE & UGC approved business programs</li>
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2 shrink-0" /> Placement-linked industry curricula</li>
              </ul>
            </div>
            <Link
              to="/courses"
              className="mt-6 inline-flex items-center text-xs font-bold text-brand-blue hover:text-brand-blueHover group"
            >
              <span>Explore PG Programs</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          </SpotlightCard>

          <SpotlightCard className="bg-slate-50/70 rounded-3xl p-7 border border-slate-200/70 hover:shadow-soft-lg transition-all flex flex-col justify-between md:col-span-2 lg:col-span-1">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-black text-xl text-brand-darkText">
                SSLC, PUC & Distance Learning
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Complete your SSLC (10th) or PUC (12th) through recognized open schooling or enroll in UGC-DEB distance degree courses tailored for working adults in West Bengaluru.
              </p>
              <ul className="space-y-2 text-xs text-slate-700 pt-2 border-t border-slate-200/60">
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2 shrink-0" /> Government-recognized certificates</li>
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2 shrink-0" /> Flexible timings with exam guidance</li>
              </ul>
            </div>
            <Link
              to="/sslc-puc"
              className="mt-6 inline-flex items-center text-xs font-bold text-brand-blue hover:text-brand-blueHover group"
            >
              <span>Learn About SSLC & PUC</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          </SpotlightCard>

        </div>

        {/* FAQs Accordion for Rich Snippet SERP Ranking */}
        <div className="bg-brand-bgLight rounded-3xl p-6 sm:p-10 border border-slate-200/80 text-left">
          <div className="max-w-2xl mb-8 space-y-2">
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-brand-blue uppercase tracking-wider">
              <HelpCircle className="w-4 h-4" />
              <span>Frequently Asked Questions</span>
            </div>
            <h3 className="font-heading font-black text-2xl sm:text-3xl text-brand-darkText">
              College Admissions in Vijayanagar, Bangalore
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Clear answers to the most common questions regarding college admissions, degrees, and counseling near Vijayanagar.
            </p>
          </div>

          <div className="space-y-3">
            {VIJAYANAGAR_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between p-4 sm:p-5 text-left text-sm sm:text-base font-bold text-brand-darkText hover:text-brand-blue transition-colors gap-4"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-brand-blue' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Quick CTA inside FAQ block */}
          <div className="mt-8 pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-600">
              Need immediate admission counseling? Call our Vijayanagar advisory desk directly:
              <strong className="block text-brand-darkText font-bold text-sm sm:inline sm:ml-2">
                {COMPANY_CONFIG.phone.display}
              </strong>
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <a
                href={`tel:${COMPANY_CONFIG.phone.raw}`}
                className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5 mr-1.5 text-brand-blue" />
                <span>Call Now</span>
              </a>
              <Link
                to="/contact?tab=admission"
                className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-brand-blue text-white text-xs font-bold uppercase tracking-wider shadow-pill hover:shadow-pill-hover transition-all"
              >
                <span>Enquire Now</span>
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
