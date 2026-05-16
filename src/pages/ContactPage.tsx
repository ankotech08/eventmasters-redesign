import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, Clock } from 'lucide-react';
import { useInView } from '../components/useInView';
import PageBanner from '../components/PageBanner';

export default function ContactPage() {
  const formRef = useInView(0.1);
  const [formData, setFormData] = useState({ name: '', email: '', projectType: '', mobile: '', details: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <>
      <PageBanner
        title="Contact Us"
        subtitle="Do you have a project in your mind?"
        image="https://eventmasterstz.co.tz/wp-content/uploads/2024/05/cta_bg-1.jpeg"
        breadcrumb="Contact"
      />

      <section ref={formRef.ref} className="relative py-24 sm:py-32 bg-dark overflow-hidden">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-orange/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <motion.div initial={{ opacity: 0, x: -40 }} animate={formRef.inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="lg:col-span-2 space-y-8">
              {[
                { icon: Phone, title: 'Call Us', value: '+255 786 469 350', sub: 'Mon-Sat, 8am-6pm EAT' },
                { icon: Mail, title: 'Email Us', value: 'info@eventmasterstz.co.tz', sub: 'We reply within 24 hours' },
                { icon: MapPin, title: 'Visit Us', value: 'Cardinal Rugambwa Social Center', sub: 'Oysterbay, Dar es Salaam, Tanzania' },
                { icon: Clock, title: 'Working Hours', value: 'Mon - Sat: 8:00 AM - 6:00 PM', sub: 'Sundays by appointment' },
              ].map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={formRef.inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }} className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange/15 to-primary/15 border border-orange/20 flex items-center justify-center flex-shrink-0 group-hover:from-orange/25 group-hover:to-primary/25 transition-all">
                    <item.icon className="w-5 h-5 text-orange" />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs tracking-wider uppercase mb-1">{item.title}</p>
                    <p className="text-white font-medium">{item.value}</p>
                    <p className="text-white/40 text-sm mt-0.5">{item.sub}</p>
                  </div>
                </motion.div>
              ))}
              <div className="pt-6 border-t border-white/5">
                <p className="text-white/40 text-xs tracking-wider uppercase mb-4">Follow Us</p>
                <a href="https://www.instagram.com/eventmasterstz/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-5 py-3 rounded-xl border border-white/10 hover:border-orange/40 text-white/60 hover:text-orange transition-all">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                  <span className="text-sm font-medium">@eventmasterstz</span>
                </a>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div initial={{ opacity: 0, x: 40 }} animate={formRef.inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.3 }} className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 sm:p-10 space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white/40 text-xs tracking-wider uppercase mb-2">Full Name *</label>
                    <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder-white/20 focus:outline-none focus:border-orange/50 transition-all" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="block text-white/40 text-xs tracking-wider uppercase mb-2">Email *</label>
                    <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder-white/20 focus:outline-none focus:border-orange/50 transition-all" placeholder="your@email.com" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white/40 text-xs tracking-wider uppercase mb-2">Project Type *</label>
                    <select required value={formData.projectType} onChange={(e) => setFormData({ ...formData, projectType: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-white focus:outline-none focus:border-orange/50 transition-all appearance-none">
                      <option value="" className="bg-dark">Select type</option>
                      <option value="corporate" className="bg-dark">Corporate Event</option>
                      <option value="social" className="bg-dark">Social Event</option>
                      <option value="exhibition" className="bg-dark">Exhibition & Trade Show</option>
                      <option value="rental" className="bg-dark">Rentals</option>
                      <option value="branding" className="bg-dark">Printing & Branding</option>
                      <option value="other" className="bg-dark">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-white/40 text-xs tracking-wider uppercase mb-2">Mobile *</label>
                    <input type="tel" required value={formData.mobile} onChange={(e) => setFormData({ ...formData, mobile: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder-white/20 focus:outline-none focus:border-orange/50 transition-all" placeholder="+255 xxx xxx xxx" />
                  </div>
                </div>
                <div>
                  <label className="block text-white/40 text-xs tracking-wider uppercase mb-2">Project Details *</label>
                  <textarea required rows={5} value={formData.details} onChange={(e) => setFormData({ ...formData, details: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder-white/20 focus:outline-none focus:border-orange/50 transition-all resize-none" placeholder="Tell us about your project..." />
                </div>
                <button type="submit" className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-4 gradient-bg text-dark font-bold text-sm tracking-wider uppercase rounded-full hover:shadow-2xl hover:shadow-orange/30 transition-all">
                  {submitted ? <span>Message Sent! ✓</span> : <><span>Send Message</span><Send className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></>}
                </button>
              </form>
            </motion.div>
          </div>

          {/* Map */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={formRef.inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.5 }} className="mt-16 rounded-2xl overflow-hidden border border-white/5">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.8!2d39.27!3d-6.76!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sOysterbay%2C+Dar+es+Salaam!5e0!3m2!1sen!2stz!4v1" width="100%" height="350" style={{ border: 0, filter: 'invert(0.9) hue-rotate(180deg) saturate(0.3) brightness(0.6)' }} allowFullScreen loading="lazy" title="Location" />
          </motion.div>
        </div>
      </section>
    </>
  );
}
