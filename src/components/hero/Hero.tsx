import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Container from '../Container';
import { slideUp, staggerContainer } from '../../lib/animations';

export default function Hero() {
  const stats = [
    { number: '18+', label: 'Years Experience' },
    { number: '5M+', label: 'Sq.Ft Delivered' },
    { number: '250+', label: 'Projects Completed' },
    { number: '100%', label: 'Happy Clients' },
  ];

  const scrollToNextSection = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background Image & Uniform Overlay */}
      <div className="absolute inset-0 z-0">
        <motion.img 
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: 'easeOut' }}
          src="https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg" 
          alt="Construction background" 
          className="w-full h-full object-cover"
        />
        {/* Exact Grey-Blue Uniform Overlay */}
        <div className="absolute inset-0 bg-[#2d4361]/85" />
      </div>

      {/* Main Hero Content */}
      <Container className="relative z-10 w-full pt-[140px] md:pt-[160px] pb-24 md:pb-32">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="w-full max-w-[900px] text-left mx-auto md:mx-0 flex flex-col items-start"
        >
          {/* Orange Badge */}
          <motion.div variants={slideUp} className="bg-[#f97316] text-white px-5 py-1.5 rounded-full inline-flex font-semibold text-sm tracking-wide mb-8 shadow-sm">
            Building Trust & Quality
          </motion.div>
          
          <motion.h1 variants={slideUp} className="text-4xl sm:text-5xl md:text-6xl lg:text-[75px] font-bold text-white mb-6 leading-[1.1] tracking-tight">
            Delivering Excellence <br className="hidden sm:block"/>
            in Construction Since 2005
          </motion.h1>

          <motion.p variants={slideUp} className="text-base sm:text-lg md:text-xl text-gray-200 mb-10 w-full max-w-[700px] font-normal leading-[1.6]">
            We forge lasting legacies through innovative design, premium materials, and unparalleled craftsmanship for residential and commercial spaces.
          </motion.p>

          <motion.div variants={slideUp} className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 w-full justify-start mb-20 md:mb-24">
            <Link
              to="/projects"
              className="w-full sm:w-auto flex justify-center items-center space-x-2 bg-[#0b1b36] border border-[#0b1b36] hover:bg-[#152e55] text-white px-8 py-3 rounded-md font-semibold text-[15px] transition-colors shadow-lg"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="w-full sm:w-auto flex justify-center items-center space-x-2 bg-transparent border border-white/40 hover:bg-white/10 text-white px-8 py-3 rounded-md font-semibold text-[15px] transition-colors"
            >
              <span>Contact Us</span>
            </Link>
          </motion.div>

          {/* Inline Stats Grid */}
          <motion.div 
             initial="hidden"
             animate="visible"
             variants={staggerContainer}
             className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 w-full max-w-[850px]"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={slideUp}
                className="flex flex-col text-left group cursor-default"
              >
                <span className="text-[36px] sm:text-[44px] font-bold text-white mb-1 leading-none tracking-tight">
                  {stat.number}
                </span>
                <span className="text-gray-300 font-normal text-[13px] md:text-sm">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </Container>

      {/* Mouse Scroll Icon (Bottom Center) */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        onClick={scrollToNextSection}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex justify-center items-end"
        aria-label="Scroll down"
      >
        <div className="w-[26px] h-[40px] border-[1.5px] border-white/60 rounded-full flex justify-center p-1.5 group hover:border-white transition-colors">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-1 h-1.5 bg-white rounded-full opacity-80"
          />
        </div>
      </motion.button>
    </section>
  );
}
