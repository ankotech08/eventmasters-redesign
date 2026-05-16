import { motion } from 'framer-motion';

interface PageBannerProps {
  title: string;
  subtitle: string;
  image: string;
  breadcrumb: string;
}

export default function PageBanner({ title, subtitle, image, breadcrumb }: PageBannerProps) {
  return (
    <section className="page-banner">
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Extra orange tint overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-deep/30 via-dark/60 to-dark/90 z-[1]" />

      <div className="page-banner-content text-center px-4 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center justify-center gap-2 text-sm mb-6"
        >
          <a href="/" className="text-white/50 hover:text-orange transition-colors">Home</a>
          <span className="text-orange">/</span>
          <span className="gradient-text font-medium">{breadcrumb}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-white/50 text-lg max-w-xl mx-auto"
        >
          {subtitle}
        </motion.p>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="w-24 h-[2px] mx-auto mt-8 gradient-bg rounded-full"
        />
      </div>
    </section>
  );
}
