import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { useInView } from '../components/useInView';
import { useEffect, useState, useRef } from 'react';

const heroImages = [
  'https://eventmasterstz.co.tz/wp-content/uploads/2026/02/Snapinsta.app_426607996_18278622505164751_5875613238901885041_n_1080.jpg',
  'https://eventmasterstz.co.tz/wp-content/uploads/2025/11/EVENT-MANAGEMENT-01.jpg',
  'https://eventmasterstz.co.tz/wp-content/uploads/2026/01/04de6f5079bf623441af6a678bc7d55a.jpg',
  'https://eventmasterstz.co.tz/wp-content/uploads/2026/03/IMG-20250214-WA0082-01.jpg',
];

const services = [
  { title: 'Event Management', image: 'https://eventmasterstz.co.tz/wp-content/uploads/2025/11/EVENT-MANAGEMENT-01.jpg', description: 'Full-scale event management from concept to execution.' },
  { title: 'Rentals', image: 'https://eventmasterstz.co.tz/wp-content/uploads/2026/01/04de6f5079bf623441af6a678bc7d55a.jpg', description: 'Premium event equipment and furniture rentals.' },
  { title: 'Printing & Branding', image: 'https://eventmasterstz.co.tz/wp-content/uploads/2026/01/BRANDING-MATERIALS-01-scaled.jpg', description: 'High-quality printing and branding solutions.' },
  { title: 'Event Planning', image: 'https://eventmasterstz.co.tz/wp-content/uploads/2026/03/IMG-20250214-WA0082-01.jpg', description: 'Strategic event planning and consultation.' },
];

const portfolioItems = [
  { title: 'Corporate Events', category: 'Corporate', image: 'https://eventmasterstz.co.tz/wp-content/uploads/2025/11/EVENT-MANAGEMENT-01.jpg' },
  { title: 'Social Events', category: 'Social', image: 'https://eventmasterstz.co.tz/wp-content/uploads/2026/02/ABOUT-US-01-scaled.jpg' },
  { title: 'Exhibitions & Trade Shows', category: 'Exhibition', image: 'https://eventmasterstz.co.tz/wp-content/uploads/2026/03/em-03.jpg' },
  { title: 'Rentals', category: 'Rentals', image: 'https://eventmasterstz.co.tz/wp-content/uploads/2026/01/04de6f5079bf623441af6a678bc7d55a.jpg' },
  { title: 'Printing & Branding', category: 'Branding', image: 'https://eventmasterstz.co.tz/wp-content/uploads/2026/01/BRANDING-MATERIALS-01-scaled.jpg' },
];

function AnimatedCounter({ target, suffix = '+' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView(0.5);
  const hasAnimated = useRef(false);
  useEffect(() => {
    if (inView && !hasAnimated.current) {
      hasAnimated.current = true;
      let start = 0;
      const duration = 2000;
      const increment = target / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) { setCount(target); clearInterval(timer); }
        else { setCount(Math.floor(start)); }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [inView, target]);
  return <span ref={ref as React.RefObject<HTMLSpanElement>}>{count.toLocaleString()}{suffix}</span>;
}

export default function HomePage() {
  const statsRef = useInView(0.2);
  const servicesRef = useInView(0.1);
  const portfolioRef = useInView(0.1);
  const ctaRef = useInView(0.2);

  return (
    <>
      {/* ========== HERO ========== */}
      <section className="relative h-screen w-full overflow-hidden">
        {heroImages.map((img, i) => (
          <div key={i} className={`absolute inset-0 hero-slide-${i + 1}`} style={{ zIndex: 1 }}>
            <img src={img} alt={`Banner ${i + 1}`} className="w-full h-full object-cover" />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-dark/60 via-dark/40 to-dark z-[2]" />
        <div className="absolute inset-0 bg-gradient-to-r from-orange-deep/10 via-transparent to-orange/5 z-[2]" />

        <div className="absolute inset-0 z-[3] pointer-events-none">
          {Array.from({ length: 25 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, width: `${2 + Math.random() * 4}px`, height: `${2 + Math.random() * 4}px`, background: i % 2 === 0 ? 'rgba(255,98,0,0.5)' : 'rgba(255,184,0,0.3)' }}
              animate={{ y: [-20, 20, -20], opacity: [0, 1, 0] }}
              transition={{ duration: 3 + Math.random() * 4, repeat: Infinity, delay: Math.random() * 3 }}
            />
          ))}
        </div>

        <div className="relative z-[4] h-full flex flex-col justify-center items-center text-center px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3 }} className="mb-6">
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-orange/30 bg-orange/5 backdrop-blur-md text-sm font-medium tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full animate-pulse gradient-bg" />
              <span className="gradient-text font-semibold">Tanzania's Premier Event Company</span>
            </span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.5 }} className="font-playfair text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white max-w-5xl leading-[1.1] mb-6">
            Where Every <span className="shimmer-text">Event</span> Comes to <span className="italic font-normal gradient-text">Life</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.7 }} className="text-lg sm:text-xl text-white/60 max-w-2xl mb-10 font-light leading-relaxed">
            Crafting unforgettable experiences that inspire, connect, and leave lasting impressions. From corporate gatherings to social celebrations.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.9 }} className="flex flex-col sm:flex-row items-center gap-4">
            <Link to="/services" className="group px-8 py-4 gradient-bg text-dark font-bold text-sm tracking-wider uppercase rounded-full hover:shadow-2xl hover:shadow-orange/30 transition-all duration-300 flex items-center gap-3">
              Explore Our Services
              <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 26 12" fill="none"><path d="M25.5303 6.53033C25.8232 6.23744 25.8232 5.76256 25.5303 5.46967L20.7574 0.696699C20.4645 0.403806 19.9896 0.403806 19.6967 0.696699C19.4038 0.989593 19.4038 1.46447 19.6967 1.75736L23.9393 6L19.6967 10.2426C19.4038 10.5355 19.4038 11.0104 19.6967 11.3033C19.9896 11.5962 20.4645 11.5962 20.7574 11.3033L25.5303 6.53033ZM0 6.75H25V5.25H0V6.75Z" fill="currentColor" /></svg>
            </Link>
            <Link to="/contact" className="px-8 py-4 border border-orange/30 text-white font-semibold text-sm tracking-wider uppercase rounded-full hover:border-orange hover:text-orange transition-all duration-300 backdrop-blur-sm">
              Apply For Meeting
            </Link>
          </motion.div>
        </div>

        <motion.a href="https://www.instagram.com/eventmasterstz/" target="_blank" rel="noopener noreferrer" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 1.2 }} className="absolute right-6 top-1/2 -translate-y-1/2 z-[5] hidden lg:flex flex-col items-center gap-4">
          <span className="text-xs text-white/40 tracking-widest uppercase" style={{ writingMode: 'vertical-rl' }}>Follow Us</span>
          <div className="w-px h-12 bg-gradient-to-b from-orange/40 to-primary/40" />
          <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-orange hover:border-orange transition-all duration-300">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
          </div>
        </motion.a>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[5] flex flex-col items-center gap-2">
          <span className="text-xs text-white/30 tracking-widest uppercase">Scroll</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}><ArrowDown className="w-4 h-4 text-orange" /></motion.div>
        </motion.div>
      </section>

      {/* ========== STATS ========== */}
      <section ref={statsRef.ref} className="relative py-20 sm:py-28 bg-dark-900 overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,98,0,0.3) 1px, transparent 0)`, backgroundSize: '40px 40px' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange/5 rounded-full blur-[200px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={statsRef.inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="text-center mb-16">
            <span className="inline-block gradient-text text-sm font-semibold tracking-widest uppercase mb-4">Our Fun Fact</span>
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Numbers That <span className="italic font-normal gradient-text">Speak</span></h2>
            <p className="text-white/50 text-lg max-w-2xl mx-auto">Our success is measured by the memories we create and the relationships we build.</p>
          </motion.div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[{ n: 500, l: 'Global Happy Clients', i: '🌍' }, { n: 1200, l: 'Projects Completed', i: '🎪' }, { n: 50, l: 'Team Members', i: '👥' }, { n: 800, l: 'Happy Clients', i: '❤️' }].map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 40 }} animate={statsRef.inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: i * 0.15 }} className="glass-card rounded-2xl p-6 sm:p-8 text-center hover:border-orange/40 transition-all duration-500">
                <div className="text-3xl mb-4">{s.i}</div>
                <p className="text-4xl sm:text-5xl font-bold gradient-text font-playfair mb-2"><AnimatedCounter target={s.n} /></p>
                <p className="text-white/50 text-sm tracking-wider uppercase">{s.l}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== SERVICES PREVIEW ========== */}
      <section ref={servicesRef.ref} className="relative py-24 sm:py-32 bg-dark overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange/3 rounded-full blur-[200px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-8">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={servicesRef.inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
              <span className="inline-block gradient-text text-sm font-semibold tracking-widest uppercase mb-4">What Can We Do</span>
              <h2 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1]">Where Every Event<br className="hidden sm:block" /> Comes to <span className="italic font-normal gradient-text">Life</span></h2>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={servicesRef.inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}>
              <Link to="/services" className="group inline-flex items-center gap-3 px-8 py-4 border border-orange/30 text-orange font-semibold text-sm tracking-wider uppercase rounded-full hover:gradient-bg hover:text-dark hover:border-transparent transition-all duration-500">
                See All Services
                <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 26 12" fill="none"><path d="M25.5303 6.53033C25.8232 6.23744 25.8232 5.76256 25.5303 5.46967L20.7574 0.696699C20.4645 0.403806 19.9896 0.403806 19.6967 0.696699C19.4038 0.989593 19.4038 1.46447 19.6967 1.75736L23.9393 6L19.6967 10.2426C19.4038 10.5355 19.4038 11.0104 19.6967 11.3033C19.9896 11.5962 20.4645 11.5962 20.7574 11.3033L25.5303 6.53033ZM0 6.75H25V5.25H0V6.75Z" fill="currentColor" /></svg>
              </Link>
            </motion.div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 50 }} animate={servicesRef.inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 + i * 0.15 }} className="group cursor-pointer">
                <Link to="/services" className="block relative rounded-2xl overflow-hidden aspect-[3/4]">
                  <img src={s.image} alt={s.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-orange/20 via-transparent to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <div className="w-10 h-[2px] bg-gradient-to-r from-orange to-primary mb-4 transition-all duration-500 group-hover:w-16" />
                    <h3 className="font-playfair text-xl sm:text-2xl font-bold text-white mb-2">{s.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">{s.description}</p>
                  </div>
                  <div className="absolute top-6 right-6 text-7xl font-playfair font-bold text-white/5 group-hover:text-orange/10 transition-colors duration-500">{String(i + 1).padStart(2, '0')}</div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== PORTFOLIO PREVIEW ========== */}
      <section ref={portfolioRef.ref} className="relative py-24 sm:py-32 bg-dark-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={portfolioRef.inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="text-center mb-16">
            <span className="inline-block gradient-text text-sm font-semibold tracking-widest uppercase mb-4">Latest Projects</span>
            <h2 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-white">Portfolio to <span className="italic font-normal gradient-text">Explore</span></h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {portfolioItems.slice(0, 2).map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 40 }} animate={portfolioRef.inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 + i * 0.1 }} className={`${i === 0 ? 'md:col-span-7' : 'md:col-span-5'} group cursor-pointer`}>
                <Link to="/portfolio" className="block relative rounded-2xl overflow-hidden aspect-[16/10] h-full">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/30 to-transparent" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-orange/15 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <span className="inline-block px-3 py-1 bg-gradient-to-r from-orange/20 to-primary/20 text-orange text-xs font-semibold tracking-wider uppercase rounded-full mb-3 backdrop-blur-sm border border-orange/20">{item.category}</span>
                    <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-white group-hover:text-orange transition-colors duration-300">{item.title}</h3>
                    <div className="mt-4 flex items-center gap-2 text-white/50 text-sm group-hover:text-orange transition-colors"><span>See Details</span><svg className="w-4 h-4 transition-transform group-hover:translate-x-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg></div>
                  </div>
                </Link>
              </motion.div>
            ))}
            {portfolioItems.slice(2).map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 40 }} animate={portfolioRef.inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }} className="md:col-span-4 group cursor-pointer">
                <Link to="/portfolio" className="block relative rounded-2xl overflow-hidden aspect-[4/3]">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="inline-block px-3 py-1 bg-gradient-to-r from-orange/20 to-primary/20 text-orange text-xs font-semibold tracking-wider uppercase rounded-full mb-3 backdrop-blur-sm border border-orange/20">{item.category}</span>
                    <h3 className="font-playfair text-xl font-bold text-white group-hover:text-orange transition-colors duration-300">{item.title}</h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/portfolio" className="group inline-flex items-center gap-3 px-8 py-4 gradient-bg text-dark font-bold text-sm tracking-wider uppercase rounded-full hover:shadow-2xl hover:shadow-orange/30 transition-all duration-300">
              View All Projects
              <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 26 12" fill="none"><path d="M25.5303 6.53033C25.8232 6.23744 25.8232 5.76256 25.5303 5.46967L20.7574 0.696699C20.4645 0.403806 19.9896 0.403806 19.6967 0.696699C19.4038 0.989593 19.4038 1.46447 19.6967 1.75736L23.9393 6L19.6967 10.2426C19.4038 10.5355 19.4038 11.0104 19.6967 11.3033C19.9896 11.5962 20.4645 11.5962 20.7574 11.3033L25.5303 6.53033ZM0 6.75H25V5.25H0V6.75Z" fill="currentColor" /></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section ref={ctaRef.ref} className="relative py-32 sm:py-40 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://eventmasterstz.co.tz/wp-content/uploads/2024/05/cta_bg-1.jpeg" alt="CTA Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-dark/80" />
          <div className="absolute inset-0 bg-gradient-to-br from-orange-deep/15 via-transparent to-orange/10" />
        </div>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 15 }).map((_, i) => (
            <motion.div key={i} className="absolute rounded-full" style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, width: `${2 + Math.random() * 3}px`, height: `${2 + Math.random() * 3}px`, background: i % 2 === 0 ? 'rgba(255,98,0,0.4)' : 'rgba(255,184,0,0.25)' }}
              animate={{ y: [-30, 30, -30], opacity: [0.2, 0.8, 0.2] }} transition={{ duration: 5 + Math.random() * 5, repeat: Infinity, delay: Math.random() * 3 }} />
          ))}
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h2 initial={{ opacity: 0, y: 40 }} animate={ctaRef.inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1 }} className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.15] mb-10">
            Let's bring your<br />event vision <span className="italic font-normal gradient-text">to</span> life
          </motion.h2>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={ctaRef.inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.3 }}>
            <Link to="/contact" className="group inline-flex items-center gap-3 px-10 py-5 gradient-bg text-dark font-bold text-sm tracking-wider uppercase rounded-full hover:shadow-2xl hover:shadow-orange/40 transition-all duration-500">
              Apply For Meeting
              <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-2" viewBox="0 0 26 12" fill="none"><path d="M25.5303 6.53033C25.8232 6.23744 25.8232 5.76256 25.5303 5.46967L20.7574 0.696699C20.4645 0.403806 19.9896 0.403806 19.6967 0.696699C19.4038 0.989593 19.4038 1.46447 19.6967 1.75736L23.9393 6L19.6967 10.2426C19.4038 10.5355 19.4038 11.0104 19.6967 11.3033C19.9896 11.5962 20.4645 11.5962 20.7574 11.3033L25.5303 6.53033ZM0 6.75H25V5.25H0V6.75Z" fill="currentColor" /></svg>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
