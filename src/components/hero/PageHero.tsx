import { motion } from 'framer-motion';
import Container from '../Container';
import { Mouse } from 'lucide-react';

interface PageHeroProps {
  title: string;
  subtitle: string;
  backgroundImage: string;
}

export default function PageHero({ title, subtitle, backgroundImage }: PageHeroProps) {
  const scrollToNextSection = () => {
    window.scrollTo({
      top: window.innerHeight * 0.7,
      behavior: 'smooth'
    });
  };

  return (
    <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background Image & Transparent Gradient Overlay matching Screenshot */}
      <div className="absolute inset-0 z-0">
        <img 
          src={backgroundImage} 
          alt={title} 
          className="w-full h-full object-cover scale-105 animate-[slow-zoom_20s_ease-in-out_infinite_alternate]"
        />
        {/* Lighter overlays to ensure construction imagery shows through brilliantly */}
        <div className="absolute inset-0 bg-[#001D3D]/30 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#021124]/60 via-transparent to-[#021124]/90" />
      </div>

      {/* Content */}
      <Container className="relative z-10 text-center w-full px-4 pt-16 md:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl mx-auto"
        >
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-4 md:mb-6 tracking-tight drop-shadow-2xl text-shadow-lg">
            {title}
          </h1>
          <p className="text-lg md:text-2xl text-gray-100 max-w-4xl mx-auto font-medium leading-relaxed drop-shadow-md">
            {subtitle}
          </p>
        </motion.div>
      </Container>

      {/* Scroll Down Indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
        onClick={scrollToNextSection}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center group cursor-pointer z-20"
        aria-label="Scroll down"
      >
        <div className="mb-2">
          <Mouse className="w-8 h-8 md:w-9 md:h-9 text-white/90 group-hover:text-white transition-colors animate-bounce" strokeWidth={1.5} />
        </div>
        <span className="text-white/90 font-semibold text-[14px] md:text-[15px] tracking-wide group-hover:text-white transition-colors text-shadow-sm">
          Scroll Down
        </span>
      </motion.button>
    </section>
  );
}
