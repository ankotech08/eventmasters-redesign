import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative bg-dark-900 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & About */}
          <div className="lg:col-span-1">
            <Link to="/">
              <img
                src="https://new.eventmasterstz.co.tz/wp-content/uploads/2025/11/LOGO-1-01.png"
                alt="Event Masters Logo"
                className="h-20 w-auto mb-6"
              />
            </Link>
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              Do you have a project in your mind? Keep connected with us. We turn your vision into extraordinary realities.
            </p>
            <a
              href="https://www.instagram.com/eventmasterstz/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/40 hover:text-orange transition-colors text-sm"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
              @eventmasterstz
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: 'Home', href: '/' },
                { name: 'About Us', href: '/about' },
                { name: 'Services', href: '/services' },
                { name: 'Portfolio', href: '/portfolio' },
                { name: 'Our Team', href: '/team' },
                { name: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-white/40 hover:text-orange transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-gradient-to-r from-orange to-primary transition-all duration-300 group-hover:w-4" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-6">Our Services</h4>
            <ul className="space-y-3">
              {[
                'Event Management',
                'Event Planning',
                'Rentals',
                'Printing & Branding',
                'Corporate Events',
                'Social Events',
              ].map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-white/40 hover:text-orange transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-gradient-to-r from-orange to-primary transition-all duration-300 group-hover:w-4" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-6">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-orange mt-0.5 flex-shrink-0" />
                <p className="text-white/60 text-sm">+255 786 469 350</p>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-orange mt-0.5 flex-shrink-0" />
                <p className="text-white/60 text-sm">info@eventmasterstz.co.tz</p>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-orange mt-0.5 flex-shrink-0" />
                <p className="text-white/60 text-sm">Cardinal Rugambwa Social Center,<br />Oysterbay, Dar es Salaam, Tanzania</p>
              </div>
            </div>

            <div className="mt-8">
              <h5 className="text-white/60 text-xs tracking-wider uppercase mb-3">Subscribe</h5>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 bg-white/5 border border-white/10 rounded-l-lg px-4 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-orange/50"
                />
                <button className="px-4 py-2.5 gradient-bg text-dark font-semibold text-xs tracking-wider uppercase rounded-r-lg hover:shadow-lg hover:shadow-orange/20 transition-all">
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">© {new Date().getFullYear()} Event Masters. All rights reserved.</p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-orange hover:border-orange transition-all duration-300"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
