import React from 'react';
import { Building2, Plane, Compass, Ticket, Sparkles, CheckCircle2, ShieldCheck, ArrowRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export const ServicesSection: React.FC = () => {
  const services = [
    {
      id: 'hotels',
      title: 'Hotels & Stays',
      description: 'Handpicked boutique hotels, luxury suites, and charming Parisian apartments.',
      icon: <Building2 className="w-5 h-5 text-white/90" />,
      badge: 'Curated'
    },
    {
      id: 'transfers',
      title: 'Airport Transfers',
      description: 'Private chauffeur service, luxury vehicles, and seamless arrivals.',
      icon: <Plane className="w-5 h-5 text-white/90" />,
      badge: 'Chauffeur'
    },
    {
      id: 'itineraries',
      title: 'Custom Itineraries',
      description: 'Personalized day-by-day travel plans crafted around your pace and preferences.',
      icon: <Compass className="w-5 h-5 text-white/90" />,
      badge: 'Tailored'
    },
    {
      id: 'tours',
      title: 'Guided Tours',
      description: 'Expert private guides, hidden walks, and skip-the-line museum entrances.',
      icon: <Ticket className="w-5 h-5 text-white/90" />,
      badge: 'Exclusive'
    },
    {
      id: 'experiences',
      title: 'Local Experiences',
      description: 'Private Seine cruises, wine & cheese tastings, and secret local discoveries.',
      icon: <Sparkles className="w-5 h-5 text-white/90" />,
      badge: 'Unforgettable'
    },
  ];

  return (
    <section className="w-full bg-transparent text-white py-24 px-4 sm:px-6 md:px-12 relative overflow-hidden font-['DM_Sans',sans-serif] border-t border-white/10">
      {/* Background subtle radial light */}
      <div 
        className="absolute bottom-0 right-0 w-[750px] h-[450px] rounded-full blur-[150px] pointer-events-none opacity-15"
        style={{
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.3) 0%, transparent 70%)'
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top Header Pill */}
        <div className="flex justify-center mb-10">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141518]/90 border border-white/20 backdrop-blur-md shadow-xl"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-white/90" />
            <span className="text-xs font-medium text-white/90 tracking-wide font-['DM_Sans']">
              Seamless Hospitality
            </span>
          </motion.div>
        </div>

        {/* 2-Column Split Layout (Distinct from Section 3's 2x2 grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-stretch">
          
          {/* Left Column (5 Cols): Main Hero Card with Headline & Paragraph */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 designer-card relative rounded-[26px] p-8 sm:p-10 bg-transparent border border-white/20 flex flex-col justify-between shadow-2xl group overflow-hidden"
          >
            {/* Background subtle shine */}
            <div className="absolute -top-12 -right-12 w-60 h-60 rounded-full bg-white/5 blur-3xl pointer-events-none" />

            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-medium border border-white/15 mb-6">
                <Star className="w-3 h-3 text-white fill-white" />
                <span>Full-Service Paris Travel</span>
              </div>

              {/* Main Headline */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white leading-[1.12] mb-6 select-none">
                You Dream.{' '}
                <span className="block font-['Instrument_Serif',serif] italic font-normal text-white mt-1">
                  We Take Care of the Rest.
                </span>
              </h2>

              {/* Main Paragraph */}
              <p className="text-sm sm:text-base text-white/80 font-normal leading-relaxed mb-8">
                Planning a trip should feel exciting—not overwhelming. From carefully selected stays and airport transfers to personalized itineraries and local experiences, our team takes care of the details so you can focus on enjoying Paris.
              </p>
            </div>

            <div>
              {/* Service Badges Row */}
              <div className="flex flex-wrap gap-1.5 mb-8 pt-6 border-t border-white/10">
                {['Hotels & Stays', 'Airport Transfers', 'Custom Itineraries', 'Guided Tours', 'Local Experiences'].map((item, idx) => (
                  <span key={idx} className="text-[11px] font-medium text-white/70 bg-white/5 px-2.5 py-1 rounded-md border border-white/10">
                    {item}
                  </span>
                ))}
              </div>

              {/* CTA Button */}
              <button className="w-full py-3.5 px-6 rounded-xl bg-white text-black font-semibold text-sm hover:bg-white/90 transition-all flex items-center justify-center gap-2 shadow-lg group-hover:scale-[1.01]">
                <span>Start Planning Your Paris Trip</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Right Column (7 Cols): Vertical Stacked Service Cards */}
          <div className="lg:col-span-7 flex flex-col gap-3.5 justify-between">
            {services.map((srv, idx) => (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="designer-card relative rounded-[20px] p-5 sm:p-6 bg-transparent border border-white/15 hover:border-white/35 transition-all duration-300 flex items-center justify-between group cursor-pointer shadow-lg"
              >
                <div className="flex items-start gap-4 pr-4">
                  <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white/90 shrink-0 group-hover:scale-110 transition-transform shadow-md mt-0.5">
                    {srv.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-base font-semibold text-white tracking-tight group-hover:translate-x-0.5 transition-transform">
                        {srv.title}
                      </h3>
                      <span className="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-white/10 text-white/80 border border-white/15">
                        {srv.badge}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-white/70 font-normal leading-relaxed">
                      {srv.description}
                    </p>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-white/50 group-hover:text-white transition-colors shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-white/80" />
                  <span>Managed</span>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

        {/* Footer Summary Pill */}
        <div className="mt-14 text-center">
          <p className="text-xs text-white/50 tracking-wider uppercase font-medium">
            Hotels & Stays · Airport Transfers · Custom Itineraries · Guided Tours · Local Experiences
          </p>
        </div>
      </div>
    </section>
  );
};
