import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';
import Container from '../Container';

// Custom Animated Counter Hook
const useCounter = (end: number, duration: number = 2000, start: boolean = false) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [end, duration, start]);
  return count;
};

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const heroRef = useRef(null);
  const { scrollY } = useScroll();

  // Parallax effects
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 1.1]);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const stats = [
    { number: 18, suffix: '+', label: 'Years of Legacy' },
    { number: 5, suffix: 'M+', label: 'Sq.Ft Delivered' },
    { number: 250, suffix: '+', label: 'Premium Projects' },
    { number: 100, suffix: '%', label: 'Client Trust' },
  ];

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden bg-brand-900">
      {/* Dynamic Background Layer */}
      <div className="absolute inset-0 z-0">
        <motion.div style={{ y: y1, scale }} className="relative w-full h-full">
          <img
            src="https://www.andacademy.com/resources/wp-content/uploads/2025/05/featur_2x-1.webp"
            alt="Structural Excellence"
            className="w-full h-full object-cover brightness-[0.4]"
          />
          {/* Animated Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-900 via-brand-900/40 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-transparent to-transparent z-10" />
        </motion.div>

        {/* Decorative Floating Elements */}
        <motion.div
          animate={{ y: [0, -20, 0], opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 right-10 w-96 h-96 bg-accent-500 rounded-full blur-[120px] z-0"
        />
      </div>

      <Container className="relative z-20 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Content Side */}
          <div className="lg:col-span-8 space-y-10">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isLoaded ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center space-x-3 bg-white/5 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full"
            >
              <div className="w-2 h-2 bg-accent-500 rounded-full animate-pulse" />
              <span className="text-white text-xs font-bold uppercase tracking-widest">ISO 9001:2015 Certified Excellence</span>
            </motion.div>

            <div className="space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={isLoaded ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] tracking-tight"
              >
                WE BUILD <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-500 to-orange-400">FUTURE</span> LEGACIES
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isLoaded ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-lg md:text-xl text-gray-400 max-w-xl leading-relaxed font-light"
              >
                Defining the skyline of Hyderabad through architectural masterpieces and engineering brilliance. Experience the gold standard in construction.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-6 items-center"
            >
              <Link
                to="/projects"
                className="group relative bg-accent-500 hover:bg-accent-600 text-white px-10 py-5 rounded-2xl font-bold transition-all shadow-xl hover:shadow-accent-500/20 active:scale-95 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Explore Our Gallery <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <motion.div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </Link>

              <Link
                to="/contact"
                className="flex items-center space-x-4 text-white hover:text-accent-500 transition-colors group"
              >
                <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center group-hover:border-accent-500 group-hover:bg-accent-500 transition-all">
                  <Play className="w-5 h-5 fill-current" />
                </div>
                <span className="font-bold tracking-wide uppercase text-sm">Consult Our Experts</span>
              </Link>
            </motion.div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 pt-12 border-t border-white/5">
              {stats.map((stat, idx) => (
                <StatItem key={idx} stat={stat} isLoaded={isLoaded} />
              ))}
            </div>
          </div>
        </div>
      </Container>

      {/* Vertical Scroll Indicator */}
      <motion.div
        style={{ opacity }}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 cursor-pointer hidden md:flex flex-col items-center gap-3"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <span className="text-[10px] text-white/40 uppercase font-black tracking-[0.3em] vertical-text">Scroll To Discover</span>
        <div className="w-px h-16 bg-gradient-to-b from-accent-500 to-transparent" />
      </motion.div>
    </section>
  );
}

function StatItem({ stat, isLoaded }: any) {
  const count = useCounter(stat.number, 2000, isLoaded);
  return (
    <div className="space-y-1">
      <h3 className="text-3xl md:text-4xl font-black text-white flex items-baseline">
        {count}{stat.suffix}
      </h3>
      <p className="text-[10px] md:text-xs font-bold text-gray-500 uppercase tracking-widest">{stat.label}</p>
    </div>
  );
}
