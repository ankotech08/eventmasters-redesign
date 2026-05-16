import { motion } from 'framer-motion';
import { useInView } from '../components/useInView';
import PageBanner from '../components/PageBanner';

const portfolioItems = [
  { title: 'Corporate Events', category: 'Corporate', image: 'https://eventmasterstz.co.tz/wp-content/uploads/2025/11/EVENT-MANAGEMENT-01.jpg', description: 'Professional corporate gatherings including conferences, seminars, product launches, and annual galas.' },
  { title: 'Social Events', category: 'Social', image: 'https://eventmasterstz.co.tz/wp-content/uploads/2026/02/ABOUT-US-01-scaled.jpg', description: 'Weddings, birthday celebrations, anniversaries, and memorable social gatherings crafted with love.' },
  { title: 'Exhibitions & Trade Shows', category: 'Exhibition', image: 'https://eventmasterstz.co.tz/wp-content/uploads/2026/03/em-03.jpg', description: 'Stand-out exhibition booths and trade show setups that attract attention and drive engagement.' },
  { title: 'Rentals', category: 'Rentals', image: 'https://eventmasterstz.co.tz/wp-content/uploads/2026/01/04de6f5079bf623441af6a678bc7d55a.jpg', description: 'Premium event furniture, equipment, lighting, and décor available for rental.' },
  { title: 'Printing & Branding', category: 'Branding', image: 'https://eventmasterstz.co.tz/wp-content/uploads/2026/01/BRANDING-MATERIALS-01-scaled.jpg', description: 'Complete branding solutions — banners, backdrops, flyers, business cards, and more.' },
  { title: 'Pyrotechnics & Effects', category: 'Effects', image: 'https://eventmasterstz.co.tz/wp-content/uploads/2026/02/PYROS-01.jpg', description: 'Stunning pyrotechnics, confetti, and special effects that make your events unforgettable.' },
];

export default function PortfolioPage() {
  const gridRef = useInView(0.1);

  return (
    <>
      <PageBanner
        title="Our Portfolio"
        subtitle="Explore our finest work across all categories"
        image="https://eventmasterstz.co.tz/wp-content/uploads/2026/02/PYROS-01.jpg"
        breadcrumb="Portfolio"
      />

      <section ref={gridRef.ref} className="relative py-24 sm:py-32 bg-dark overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/3 rounded-full blur-[150px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={gridRef.inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="text-center mb-16">
            <span className="inline-block gradient-text text-sm font-semibold tracking-widest uppercase mb-4">Latest Projects</span>
            <h2 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-white">Portfolio to <span className="italic font-normal gradient-text">Explore</span></h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioItems.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 50 }} animate={gridRef.inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: i * 0.1 }} className="group cursor-pointer">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-transparent" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-orange-deep/25 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="inline-block px-3 py-1 bg-gradient-to-r from-orange/20 to-primary/20 text-orange text-xs font-semibold tracking-wider uppercase rounded-full mb-3 backdrop-blur-sm border border-orange/20">{item.category}</span>
                    <h3 className="font-playfair text-xl sm:text-2xl font-bold text-white group-hover:text-orange transition-colors duration-300">{item.title}</h3>
                    <p className="text-white/40 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">{item.description}</p>
                  </div>
                  <div className="absolute top-6 right-6 w-10 h-10 rounded-full border border-orange/30 flex items-center justify-center text-orange opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H7M17 7V17" /></svg>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
