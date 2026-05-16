import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from '../components/useInView';
import PageBanner from '../components/PageBanner';

const services = [
  { title: 'Event Management', image: 'https://eventmasterstz.co.tz/wp-content/uploads/2025/11/EVENT-MANAGEMENT-01.jpg', description: 'Full-scale event management from concept to execution, ensuring every detail is perfectly orchestrated. We handle logistics, vendor coordination, timelines, and on-site management so you can enjoy a seamless experience.' },
  { title: 'Rentals', image: 'https://eventmasterstz.co.tz/wp-content/uploads/2026/01/04de6f5079bf623441af6a678bc7d55a.jpg', description: 'Premium event equipment and furniture rentals to create the perfect atmosphere for any occasion. From elegant chairs and tables to lighting, sound systems, and décor — we have it all.' },
  { title: 'Printing & Branding', image: 'https://eventmasterstz.co.tz/wp-content/uploads/2026/01/BRANDING-MATERIALS-01-scaled.jpg', description: 'High-quality printing and branding solutions to make your event identity stand out. Banners, backdrops, invitations, corporate materials, and more — all crafted with precision.' },
  { title: 'Event Planning', image: 'https://eventmasterstz.co.tz/wp-content/uploads/2026/03/IMG-20250214-WA0082-01.jpg', description: 'Strategic event planning and consultation to bring your vision to life with precision. From concept development and budgeting to theme design and vendor selection.' },
];

export default function ServicesPage() {
  const gridRef = useInView(0.1);
  const detailRef = useInView(0.1);

  return (
    <>
      <PageBanner
        title="Our Services"
        subtitle="Where Every Event Comes to Life"
        image="https://eventmasterstz.co.tz/wp-content/uploads/2025/11/EVENT-MANAGEMENT-01.jpg"
        breadcrumb="Services"
      />

      {/* ========== SERVICES GRID ========== */}
      <section ref={gridRef.ref} className="relative py-24 sm:py-32 bg-dark overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange/3 rounded-full blur-[200px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={gridRef.inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="text-center mb-16">
            <span className="inline-block gradient-text text-sm font-semibold tracking-widest uppercase mb-4">What Can We Do</span>
            <h2 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-white">Comprehensive <span className="italic font-normal gradient-text">Solutions</span></h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-8">
            {services.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 50 }} animate={gridRef.inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: i * 0.15 }} className="group">
                <div className="relative rounded-2xl overflow-hidden aspect-[16/10]">
                  <img src={s.image} alt={s.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-orange-deep/20 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div className="w-12 h-[2px] bg-gradient-to-r from-orange to-primary mb-4 transition-all duration-500 group-hover:w-20" />
                    <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-white mb-3 group-hover:text-orange transition-colors">{s.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed max-w-lg">{s.description}</p>
                  </div>
                  <div className="absolute top-6 right-6 text-8xl font-playfair font-bold text-white/5 group-hover:text-orange/10 transition-colors duration-500">{String(i + 1).padStart(2, '0')}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== DETAIL SECTION ========== */}
      <section ref={detailRef.ref} className="relative py-24 sm:py-32 bg-dark-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {services.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 40 }} animate={detailRef.inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: i * 0.1 }}
              className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center ${i > 0 ? 'mt-20 pt-20 border-t border-white/5' : ''}`}>
              <div className="lg:w-1/2">
                <div className="rounded-2xl overflow-hidden aspect-[4/3] img-overlay-container">
                  <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="lg:w-1/2">
                <span className="gradient-text text-sm font-semibold tracking-widest uppercase">Service {String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-playfair text-3xl sm:text-4xl font-bold text-white mt-3 mb-6">{s.title}</h3>
                <p className="text-white/50 text-lg leading-relaxed mb-8">{s.description}</p>
                <Link to="/contact" className="group inline-flex items-center gap-3 px-8 py-4 gradient-bg text-dark font-bold text-sm tracking-wider uppercase rounded-full hover:shadow-2xl hover:shadow-orange/30 transition-all duration-300">
                  Get Started
                  <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 26 12" fill="none"><path d="M25.5303 6.53033C25.8232 6.23744 25.8232 5.76256 25.5303 5.46967L20.7574 0.696699C20.4645 0.403806 19.9896 0.403806 19.6967 0.696699C19.4038 0.989593 19.4038 1.46447 19.6967 1.75736L23.9393 6L19.6967 10.2426C19.4038 10.5355 19.4038 11.0104 19.6967 11.3033C19.9896 11.5962 20.4645 11.5962 20.7574 11.3033L25.5303 6.53033ZM0 6.75H25V5.25H0V6.75Z" fill="currentColor" /></svg>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
