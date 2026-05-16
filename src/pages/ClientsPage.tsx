import { motion } from 'framer-motion';
import { useInView } from '../components/useInView';
import PageBanner from '../components/PageBanner';

const clientLogos = [
  'https://eventmasterstz.co.tz/wp-content/uploads/2026/03/Tononoka-01-01.png',
  'https://eventmasterstz.co.tz/wp-content/uploads/2026/03/361-01-01.png',
  'https://eventmasterstz.co.tz/wp-content/uploads/2026/03/AMERICAN-2-01.png',
  'https://eventmasterstz.co.tz/wp-content/uploads/2026/03/CCM-01.png',
  'https://eventmasterstz.co.tz/wp-content/uploads/2026/03/CMG-01.png',
  'https://eventmasterstz.co.tz/wp-content/uploads/2026/03/HUGO-DOMINGO-01.png',
  'https://eventmasterstz.co.tz/wp-content/uploads/2026/03/I-and-M-Bank-01.png',
  'https://eventmasterstz.co.tz/wp-content/uploads/2026/03/INDOASSIAN-01.png',
  'https://eventmasterstz.co.tz/wp-content/uploads/2026/03/Kila-kitu-production-01-01.png',
  'https://eventmasterstz.co.tz/wp-content/uploads/2026/03/KILIFAIR-01-01.png',
  'https://eventmasterstz.co.tz/wp-content/uploads/2026/03/Merck-01-scaled.png',
  'https://eventmasterstz.co.tz/wp-content/uploads/2026/03/REVOLUTION-01-01.png',
  'https://eventmasterstz.co.tz/wp-content/uploads/2026/03/RYTHM-AFRICA-01.png',
  'https://eventmasterstz.co.tz/wp-content/uploads/2026/03/STR8UP-VIBE-01.png',
  'https://eventmasterstz.co.tz/wp-content/uploads/2026/03/TANZANIA-ENERGY-01.png',
  'https://eventmasterstz.co.tz/wp-content/uploads/2026/03/TEDx-01.png',
  'https://eventmasterstz.co.tz/wp-content/uploads/2026/03/THE-FOOD-CARNIVAL-01.png',
];

export default function ClientsPage() {
  const gridRef = useInView(0.1);
  const marqueeRef = useInView(0.1);

  return (
    <>
      <PageBanner
        title="Our Clients"
        subtitle="Brands That Trust Us"
        image="https://eventmasterstz.co.tz/wp-content/uploads/2026/01/BRANDING-MATERIALS-01-scaled.jpg"
        breadcrumb="Clients"
      />

      {/* ========== CLIENTS GRID ========== */}
      <section ref={gridRef.ref} className="relative py-24 sm:py-32 bg-dark overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange/3 rounded-full blur-[200px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={gridRef.inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="text-center mb-16">
            <span className="inline-block gradient-text text-sm font-semibold tracking-widest uppercase mb-4">Trusted Partners</span>
            <h2 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">Brands That <span className="italic font-normal gradient-text">Trust Us</span></h2>
            <p className="text-white/50 text-lg max-w-2xl mx-auto">We're proud to have partnered with some of the most prestigious brands and organizations across Tanzania and beyond.</p>
          </motion.div>

          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-6">
            {clientLogos.map((logo, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} animate={gridRef.inView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.5, delay: i * 0.05 }}
                className="glass-card rounded-2xl p-6 flex items-center justify-center aspect-square group hover:border-orange/30 transition-all duration-500">
                <img src={logo} alt="Client logo" className="max-w-full max-h-full object-contain opacity-50 group-hover:opacity-100 transition-all duration-500 filter grayscale group-hover:grayscale-0" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== MARQUEE ========== */}
      <section ref={marqueeRef.ref} className="relative py-16 bg-dark-900 overflow-hidden">
        <div className="golden-line mb-12" />
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-dark-900 to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-dark-900 to-transparent z-10" />
          <div className="flex animate-marquee">
            {[...clientLogos, ...clientLogos].map((logo, i) => (
              <div key={i} className="flex-shrink-0 mx-8 w-28 h-20 flex items-center justify-center group">
                <img src={logo} alt="Client" className="max-w-full max-h-full object-contain opacity-40 group-hover:opacity-100 transition-all duration-500 filter grayscale group-hover:grayscale-0" />
              </div>
            ))}
          </div>
          <div className="flex mt-8" style={{ animation: 'marquee 30s linear infinite reverse' }}>
            {[...clientLogos.slice().reverse(), ...clientLogos.slice().reverse()].map((logo, i) => (
              <div key={i} className="flex-shrink-0 mx-8 w-28 h-20 flex items-center justify-center group">
                <img src={logo} alt="Client" className="max-w-full max-h-full object-contain opacity-30 group-hover:opacity-100 transition-all duration-500 filter grayscale group-hover:grayscale-0" />
              </div>
            ))}
          </div>
        </div>
        <div className="golden-line mt-12" />
      </section>
    </>
  );
}
