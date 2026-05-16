import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { useInView } from '../components/useInView';
import PageBanner from '../components/PageBanner';

export default function AboutPage() {
  const aboutRef = useInView(0.1);
  const whyRef = useInView(0.1);

  return (
    <>
      <PageBanner
        title="About Us"
        subtitle="Where Vision Meets Perfection"
        image="https://eventmasterstz.co.tz/wp-content/uploads/2026/02/ABOUT-US-01-scaled.jpg"
        breadcrumb="About Us"
      />

      {/* ========== ABOUT CONTENT ========== */}
      <section ref={aboutRef.ref} className="relative py-24 sm:py-32 bg-dark noise-overlay overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-orange/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -60 }} animate={aboutRef.inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 1 }} className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded-2xl overflow-hidden aspect-[3/4] img-overlay-container">
                    <img src="https://eventmasterstz.co.tz/wp-content/uploads/2026/02/PYROS-01.jpg" alt="Pyrotechnics" className="w-full h-full object-cover" />
                  </div>
                  <div className="rounded-2xl overflow-hidden aspect-square img-overlay-container">
                    <img src="https://eventmasterstz.co.tz/wp-content/uploads/2026/02/ACCESS-01.jpg" alt="Event Access" className="w-full h-full object-cover" />
                  </div>
                </div>
                <div className="pt-8 space-y-4">
                  <div className="rounded-2xl overflow-hidden aspect-square img-overlay-container">
                    <img src="https://eventmasterstz.co.tz/wp-content/uploads/2026/02/ABOUT-US-01-scaled.jpg" alt="About" className="w-full h-full object-cover" />
                  </div>
                  <div className="rounded-2xl overflow-hidden aspect-[3/4] relative">
                    <img src="https://eventmasterstz.co.tz/wp-content/uploads/2026/02/why-choose-us-01.jpg" alt="Why Choose Us" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-deep/30 to-orange/20 flex items-center justify-center">
                      <div className="text-center text-white"><p className="text-4xl font-bold font-playfair">10+</p><p className="text-sm tracking-wider uppercase mt-1">Years of Excellence</p></div>
                    </div>
                  </div>
                </div>
              </div>
              <motion.div animate={{ y: [-10, 10, -10] }} transition={{ duration: 4, repeat: Infinity }} className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full gradient-bg flex items-center justify-center shadow-2xl glow-orange-strong z-10">
                <div className="text-center text-dark"><p className="text-2xl font-bold">★</p><p className="text-xs font-bold uppercase tracking-wider">Award<br/>Winning</p></div>
              </motion.div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 60 }} animate={aboutRef.inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 1, delay: 0.2 }}>
              <span className="inline-block gradient-text text-sm font-semibold tracking-widest uppercase mb-4">About Us</span>
              <h2 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-[1.1]">Where Vision Meets <span className="italic font-normal gradient-text">Perfection</span></h2>
              <p className="text-white/60 text-lg leading-relaxed mb-6">At <strong className="gradient-text">Event Masters</strong>, we turn ordinary moments into extraordinary memories. Powered by a dynamic and creative team, we specialize in crafting unforgettable events that inspire, connect, and leave lasting impressions.</p>
              <p className="text-white/60 text-lg leading-relaxed mb-8">From corporate gatherings and weddings to social celebrations, we bring your vision to life with precision, style, and innovation. Every event we create tells a story — your story.</p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[{ icon: '🎯', text: 'Precision Planning' }, { icon: '✨', text: 'Creative Innovation' }, { icon: '🤝', text: 'Dedicated Support' }, { icon: '🏆', text: 'Award Winning' }].map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={aboutRef.inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }} className="flex items-center gap-3 p-3 rounded-xl glass-card hover:border-orange/30 transition-all">
                    <span className="text-2xl">{item.icon}</span><span className="text-white/80 text-sm font-medium">{item.text}</span>
                  </motion.div>
                ))}
              </div>
              <p className="text-white/40 text-sm">Based in <span className="gradient-text font-medium">Dar es Salaam, Tanzania</span><br />Cardinal Rugambwa Social Center, Oysterbay</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========== WHY CHOOSE US ========== */}
      <section ref={whyRef.ref} className="relative py-24 sm:py-32 bg-dark-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} animate={whyRef.inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 1 }} className="relative">
              <div className="rounded-2xl overflow-hidden aspect-[4/5] relative">
                <img src="https://eventmasterstz.co.tz/wp-content/uploads/2026/02/why-choose-us-01.jpg" alt="Why Choose Us" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent" />
              </div>
              <motion.div animate={{ y: [-8, 8, -8] }} transition={{ duration: 5, repeat: Infinity }} className="absolute -bottom-8 -right-4 sm:right-8 glass-card rounded-2xl p-6 border border-orange/20 max-w-[220px]">
                <div className="text-4xl font-playfair font-bold gradient-text mb-1">100%</div>
                <p className="text-white/60 text-sm">Client satisfaction on every event we deliver</p>
              </motion.div>
              <div className="absolute -top-4 -left-4 w-full h-full border-2 border-orange/10 rounded-2xl -z-10" />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} animate={whyRef.inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 1, delay: 0.2 }}>
              <span className="inline-block gradient-text text-sm font-semibold tracking-widest uppercase mb-4">Why Choose Us</span>
              <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-white mb-6 leading-[1.1]">Highly experienced <span className="italic font-normal gradient-text">people</span> with us</h2>
              <p className="text-white/50 text-lg leading-relaxed mb-6">At Event Masters, we combine innovation, attention to detail, and exceptional service to deliver events that inspire, connect, and impress.</p>
              <p className="text-white/50 text-lg leading-relaxed mb-8">With a passionate team and a creative approach, we bring your ideas to life — transforming ordinary spaces into extraordinary experiences.</p>
              <div className="space-y-3">
                {['Innovative event design and creative concepts', 'Attention to every detail, no matter how small', 'Exceptional service from start to finish', 'Passionate and experienced team', 'Transforming ordinary spaces into extraordinary experiences', 'Building lasting relationships with every client'].map((r, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={whyRef.inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }} className="flex items-center gap-3 group">
                    <CheckCircle className="w-5 h-5 text-orange flex-shrink-0" />
                    <span className="text-white/60 text-sm group-hover:text-white/80 transition-colors">{r}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========== QUOTE ========== */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://eventmasterstz.co.tz/wp-content/uploads/2024/05/cta_bg-1.jpeg" alt="Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-dark/85 backdrop-blur-sm" />
          <div className="absolute inset-0 bg-gradient-to-r from-orange-deep/10 via-transparent to-orange/5" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange/30 to-transparent" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="w-16 h-16 mx-auto mb-8 rounded-full border border-orange/30 flex items-center justify-center">
            <span className="gradient-text text-3xl font-playfair">"</span>
          </div>
          <h2 className="font-playfair text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium text-white leading-relaxed">
            Our agile process is ability to adapt and respond to change. <span className="gradient-text italic">Agile organizations</span> view change as an opportunity, not a threat.
          </h2>
          <div className="mt-10 flex items-center justify-center gap-4">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-orange/50" />
            <span className="gradient-text text-sm font-semibold tracking-widest uppercase">Event Masters</span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-orange/50" />
          </div>
        </div>
      </section>
    </>
  );
}
