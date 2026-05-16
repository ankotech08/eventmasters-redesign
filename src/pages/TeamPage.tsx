import { motion } from 'framer-motion';
import { Award, Trophy, Star } from 'lucide-react';
import { useInView } from '../components/useInView';
import PageBanner from '../components/PageBanner';

const teamMembers = [
  { name: 'Carlos', role: 'Founder & CEO', image: 'https://eventmasterstz.co.tz/wp-content/uploads/2026/03/CARLOS-01-888x1024.jpg' },
  { name: 'Maureen', role: 'Creative Director', image: 'https://eventmasterstz.co.tz/wp-content/uploads/2026/03/MAUREEN-01-888x1024.jpg' },
  { name: 'Grace', role: 'Event Coordinator', image: 'https://eventmasterstz.co.tz/wp-content/uploads/2026/03/GRACE-01-888x1024.jpg' },
  { name: 'Samwel', role: 'Operations Manager', image: 'https://eventmasterstz.co.tz/wp-content/uploads/2026/03/SAMWEL-01-1-888x1024.jpg' },
  { name: 'John', role: 'Logistics Lead', image: 'https://eventmasterstz.co.tz/wp-content/uploads/2026/03/JOHN-01-888x1024.jpg' },
];

const awards = [
  { icon: Trophy, title: 'Best Event Company', year: '2024', description: 'Recognized as the leading event management company in Tanzania.' },
  { icon: Award, title: 'Excellence in Innovation', year: '2023', description: 'Award for innovative event design and creative solutions.' },
  { icon: Star, title: 'Client Satisfaction', year: '2024', description: 'Top-rated event company with 99% client satisfaction rate.' },
];

export default function TeamPage() {
  const teamRef = useInView(0.1);
  const awardsRef = useInView(0.1);

  return (
    <>
      <PageBanner
        title="Our Team"
        subtitle="Awesome Team Members"
        image="https://eventmasterstz.co.tz/wp-content/uploads/2026/02/ACCESS-01.jpg"
        breadcrumb="Team"
      />

      {/* ========== TEAM GRID ========== */}
      <section ref={teamRef.ref} className="relative py-24 sm:py-32 bg-dark overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={teamRef.inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="text-center mb-16">
            <span className="inline-block gradient-text text-sm font-semibold tracking-widest uppercase mb-4">Our Team</span>
            <h2 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-white">Awesome Team <span className="italic font-normal gradient-text">Members</span></h2>
            <p className="text-white/50 text-lg max-w-2xl mx-auto mt-4">Meet the passionate professionals who bring your events to life with creativity, precision, and dedication.</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {teamMembers.map((member, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 40 }} animate={teamRef.inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: i * 0.1 }} className="group">
                <div className="relative rounded-2xl overflow-hidden aspect-[3/4]">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
                  <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-orange/40 transition-all duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                    <h3 className="font-playfair text-lg sm:text-xl font-bold text-white group-hover:text-orange transition-colors">{member.name}</h3>
                    <p className="text-white/50 text-xs sm:text-sm tracking-wider uppercase mt-1">{member.role}</p>
                  </div>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none bg-gradient-to-tr from-orange-deep/10 via-transparent to-transparent" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== AWARDS ========== */}
      <section ref={awardsRef.ref} className="relative py-20 sm:py-28 bg-dark-900 overflow-hidden">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-orange/5 rounded-full blur-[150px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} animate={awardsRef.inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
              <span className="inline-block gradient-text text-sm font-semibold tracking-widest uppercase mb-4">Our Awards</span>
              <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-white mb-6">We get multiple <span className="italic font-normal gradient-text">awards</span></h2>
              <p className="text-white/50 text-lg leading-relaxed">Our commitment to excellence has been recognized across the industry. Each award reflects our dedication to creating exceptional events.</p>
            </motion.div>
            <div className="space-y-6">
              {awards.map((award, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: 40 }} animate={awardsRef.inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 + i * 0.15 }}
                  className="group glass-card rounded-2xl p-6 flex items-start gap-5 hover:border-orange/30 transition-all duration-500">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange/15 to-primary/15 border border-orange/20 flex items-center justify-center flex-shrink-0 group-hover:from-orange/25 group-hover:to-primary/25 transition-all">
                    <award.icon className="w-6 h-6 text-orange" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-white font-semibold text-lg group-hover:text-orange transition-colors">{award.title}</h3>
                      <span className="px-2 py-0.5 bg-gradient-to-r from-orange/15 to-primary/15 text-orange text-xs font-semibold rounded-full">{award.year}</span>
                    </div>
                    <p className="text-white/40 text-sm">{award.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
