import { motion } from 'framer-motion';
import {
  Building,
  Wrench,
  Home,
  Factory,
  Hammer,
  Ruler,
  Paintbrush,
  HardHat,
  ClipboardCheck,
  Droplet,
  Zap,
  TreePine,
} from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import SectionWrapper from '../components/SectionWrapper';
import Container from '../components/Container';
import PageHero from '../components/hero/PageHero';

const Services = () => {
  const services = [
    {
      icon: Building,
      title: 'Residential Construction',
      description: 'From single-family homes to multi-unit developments, we bring your residential vision to life with precision and care.',
    },
    {
      icon: Factory,
      title: 'Commercial Construction',
      description: 'Office buildings, retail spaces, and commercial complexes built to support your business goals and growth.',
    },
    {
      icon: Home,
      title: 'Custom Home Building',
      description: 'Your dream home, designed and built exactly to your specifications with premium materials and craftsmanship.',
    },
    {
      icon: Wrench,
      title: 'Renovation & Remodeling',
      description: 'Transform existing spaces with comprehensive renovation services that breathe new life into your property.',
    },
    {
      icon: Ruler,
      title: 'Design & Planning',
      description: 'Expert architectural design and project planning services to ensure your vision is perfectly executed.',
    },
    {
      icon: ClipboardCheck,
      title: 'Project Management',
      description: 'Complete oversight of your construction project from start to finish, ensuring timeline and budget adherence.',
    },
    {
      icon: HardHat,
      title: 'Site Development',
      description: 'Professional site preparation, grading, and infrastructure development for construction projects of any scale.',
    },
    {
      icon: Paintbrush,
      title: 'Interior Finishing',
      description: 'High-quality interior finishing services including flooring, painting, and custom millwork.',
    },
    {
      icon: Droplet,
      title: 'Plumbing Services',
      description: 'Comprehensive plumbing installation and maintenance for residential and commercial properties.',
    },
    {
      icon: Zap,
      title: 'Electrical Systems',
      description: 'Professional electrical installation and upgrades ensuring safety and compliance with all codes.',
    },
    {
      icon: TreePine,
      title: 'Landscaping',
      description: 'Beautiful outdoor spaces that complement your construction project and enhance property value.',
    },
    {
      icon: Hammer,
      title: 'Structural Repairs',
      description: 'Expert structural assessment and repair services to maintain the integrity of your building.',
    },
  ];

  const process = [
    {
      step: '01',
      title: 'Consultation',
      description: 'We meet to discuss your vision, requirements, and project goals.',
    },
    {
      step: '02',
      title: 'Planning & Design',
      description: 'Our team creates detailed plans and designs tailored to your needs.',
    },
    {
      step: '03',
      title: 'Proposal & Agreement',
      description: 'You receive a comprehensive proposal with transparent pricing.',
    },
    {
      step: '04',
      title: 'Construction',
      description: 'Skilled professionals bring your project to life with precision.',
    },
    {
      step: '05',
      title: 'Quality Assurance',
      description: 'Rigorous inspections ensure everything meets our high standards.',
    },
    {
      step: '06',
      title: 'Project Completion',
      description: 'Final walkthrough and handover of your completed project.',
    },
  ];

  return (
    <div className="min-h-screen">
      <PageHero
        title="Our Services"
        subtitle="Comprehensive construction solutions backed by elite expertise and a commitment to excellence."
        backgroundImage="https://images.pexels.com/photos/1463917/pexels-photo-1463917.jpeg"
      />

      {/* SERVICES GRID */}
      <SectionWrapper bgWhite={true}>
        <div className="text-center mb-12 md:mb-20 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-900 mb-4 md:mb-6 tracking-tight">
            What We Offer
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            A complete suite of construction services tailored for modern residential and commercial needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} index={index} />
          ))}
        </div>
      </SectionWrapper>

      {/* PROCESS SECTION */}
      <SectionWrapper bgWhite={false}>
        <div className="text-center mb-12 md:mb-20 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-900 mb-4 md:mb-6 tracking-tight">
            Our Process
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            A streamlined approach designed to deliver exceptional results on time and within budget.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {process.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="bg-white p-6 sm:p-8 md:p-10 rounded-3xl shadow-soft border border-black/5 hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="text-6xl sm:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-accent-500/30 to-transparent mb-4 sm:mb-6">
                {item.step}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-brand-900 mb-3 sm:mb-4 group-hover:text-accent-600 transition-colors">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed text-base sm:text-lg">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* WHY CHOOSE US (MINI STATS) */}
      <section className="py-16 md:py-24 bg-brand-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1216544/pexels-photo-1216544.jpeg?auto=compress&cs=tinysrgb&w=1600')] bg-cover bg-center mix-blend-overlay opacity-10" />
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-8 md:mb-12 tracking-tight">Why Choose KVR?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 md:gap-12 mt-8 md:mt-12">
              <div className="p-6 md:p-8 border border-white/10 rounded-3xl bg-white/5 backdrop-blur-sm">
                <div className="text-4xl sm:text-5xl font-black text-accent-500 mb-3 sm:mb-4 drop-shadow-glow">15+</div>
                <p className="text-gray-300 text-base sm:text-lg font-medium tracking-wide">Years of Experience</p>
              </div>
              <div className="p-6 md:p-8 border border-white/10 rounded-3xl bg-white/5 backdrop-blur-sm">
                <div className="text-4xl sm:text-5xl font-black text-accent-500 mb-3 sm:mb-4 drop-shadow-glow">500+</div>
                <p className="text-gray-300 text-base sm:text-lg font-medium tracking-wide">Completed Projects</p>
              </div>
              <div className="p-6 md:p-8 border border-white/10 rounded-3xl bg-white/5 backdrop-blur-sm sm:col-span-2 md:col-span-1">
                <div className="text-4xl sm:text-5xl font-black text-accent-500 mb-3 sm:mb-4 drop-shadow-glow">98%</div>
                <p className="text-gray-300 text-base sm:text-lg font-medium tracking-wide">Client Satisfaction</p>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>
    </div>
  );
};

export default Services;
