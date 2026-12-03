import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { COMPANY_CONFIG } from '../../config/company';
import { trackWhatsAppClick } from '../../lib/analytics';
import { AnimatedCounter } from '../common/AnimatedCounter';

export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-brand-bgLight pt-12 pb-20 lg:pt-16 lg:pb-28">
      {/* Background ambient photographic backdrop with smooth white overlay wash */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1800&q=80"
          alt="Students studying and collaborating"
          className="w-full h-full object-cover object-center opacity-30 lg:opacity-40"
        />
        {/* Soft gradient wash ensuring maximum text readability like the reference */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-bgLight via-transparent to-white/60"></div>
        
        {/* Ambient floating glows with gentle breathing animation */}
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 right-1/4 w-96 h-96 rounded-full bg-brand-blue/15 blur-3xl pointer-events-none"
        />
        <motion.div 
          animate={{ y: [0, -20, 0], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-10 left-10 w-80 h-80 rounded-full bg-purple-400/15 blur-3xl pointer-events-none"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          
          {/* Left Text Block with smooth staggered animation */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6 text-left"
          >
            
            {/* Clean editorial location eyebrow */}
            <p className="font-heading font-semibold text-xs uppercase tracking-widest text-brand-blue">
              Vijayanagar, Bengaluru
            </p>

            {/* Headline matching "Learn Smarter. Grow Faster." layout */}
            <h1 className="font-heading font-black text-5xl sm:text-6xl lg:text-7xl text-brand-darkText tracking-tight leading-[1.08]">
              Learn <br />
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-brand-blue inline-block"
              >
                Smarter.
              </motion.span> <br />
              Grow Faster.
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl font-normal">
              Your trusted pathway to the best colleges near Vijayanagar, Bangalore — offering accredited UG &amp; PG degrees, SSLC &amp; PUC completion, flexible distance education, and corporate recruitment &amp; placement solutions for graduates and hiring partners.
            </p>

            {/* Pill CTAs matching the reference design */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/recruitment"
                  className="pill-shimmer inline-flex items-center justify-center px-8 py-4 rounded-full font-heading font-bold text-xs uppercase tracking-wider text-white bg-brand-blue hover:bg-brand-blueHover shadow-pill hover:shadow-pill-hover transition-all"
                >
                  <span>Recruitment</span>
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/courses"
                  className="inline-flex items-center justify-center px-8 py-4 rounded-full font-heading font-bold text-xs uppercase tracking-wider text-slate-700 bg-white/95 hover:bg-white border border-slate-200/90 shadow-soft-sm hover:shadow-soft transition-all"
                >
                  <span>Explore Courses</span>
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <a
                  href={`https://wa.me/${COMPANY_CONFIG.whatsapp.raw}?text=${encodeURIComponent('Hello Talent Path Solutions! I would like to explore programs and guidance options.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick('hero_button')}
                  className="inline-flex items-center justify-center px-4 py-3 text-emerald-600 hover:text-emerald-700 font-semibold text-xs transition-colors"
                  title="Chat on WhatsApp"
                >
                  <MessageCircle className="w-4 h-4 mr-1.5 inline fill-current" />
                  <span className="underline underline-offset-4">Chat on WhatsApp</span>
                </a>
              </motion.div>
            </div>

          </motion.div>

          {/* Right Visual Image Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              
              {/* Elevated Group Photo Card */}
              <div className="relative rounded-3xl sm:rounded-4xl overflow-hidden shadow-soft-xl border border-slate-100 bg-white p-2.5 sm:p-3 hover:shadow-2xl transition-shadow duration-500 group">
                {/* Full-width 25:12 (1600x768) container so all students & mentors fit cleanly without cropping */}
                <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden aspect-[25/12] bg-slate-100">
                  <img
                    src="/1st%20image.jpg"
                    alt="Talent Path Solutions students and faculty mentors in Vijayanagar, Bangalore"
                    className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                  />
                </div>

                {/* Stat Card docked cleanly below photo so seated students remain 100% visible */}
                <div className="mt-3 bg-slate-50/90 rounded-2xl sm:rounded-3xl p-4 sm:p-5 border border-slate-100 shadow-soft-sm">
                  <div className="grid grid-cols-2 divide-x divide-slate-200/80 text-center">
                    
                    <div className="pr-4">
                      <p className="font-heading font-black text-2xl sm:text-3xl text-brand-darkText">
                        <AnimatedCounter to={10} suffix="K+" duration={1.8} />
                      </p>
                      <p className="text-[11px] font-semibold text-slate-500 mt-0.5">
                        Students Guided
                      </p>
                    </div>

                    <div className="pl-4">
                      <p className="font-heading font-black text-2xl sm:text-3xl text-brand-darkText">
                        <AnimatedCounter to={96} suffix="%" duration={1.8} />
                      </p>
                      <p className="text-[11px] font-semibold text-slate-500 mt-0.5">
                        Advisory Satisfaction
                      </p>
                    </div>

                  </div>
                </div>

              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

