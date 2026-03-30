import { motion } from 'framer-motion';
import Container from '../Container';

interface PageHeroProps {
  title: string;
  subtitle: string;
  backgroundImage: string;
}

export default function PageHero({ title, subtitle, backgroundImage }: PageHeroProps) {
  const scrollToNextSection = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image & Uniform Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={backgroundImage} 
          alt={title} 
          className="w-full h-full object-cover scale-105 animate-[slow-zoom_20s_ease-in-out_infinite_alternate]"
        />
        <div className="absolute inset-0 bg-[#2d4361]/85" />
      </div>

      {/* Content */}
      <Container className="relative z-10 text-center w-full px-4 pt-[100px] md:pt-[120px]">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl lg:text-[80px] font-bold text-white mb-6 md:mb-8 tracking-tight leading-[1]">
            {title}
          </h1>
          <p className="text-lg md:text-2xl text-gray-200 max-w-4xl mx-auto font-normal leading-relaxed">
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
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center group cursor-pointer z-20"
        aria-label="Scroll down"
      >
        <div className="w-[30px] h-[48px] border-[1.5px] border-white/60 rounded-full flex justify-center p-2 group-hover:border-white transition-colors mb-2.5">
          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-1.5 h-2.5 bg-white rounded-full opacity-90"
          />
        </div>
        <span className="text-white/80 font-medium text-[15px] tracking-wide group-hover:text-white transition-colors text-shadow-sm">Scroll Down</span>
      </motion.button>
    </section>
  );
}
