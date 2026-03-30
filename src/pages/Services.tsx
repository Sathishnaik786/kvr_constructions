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

const Services = () => {
  const services = [
    {
      icon: Building,
      title: 'Residential Construction',
      description:
        'From single-family homes to multi-unit developments, we bring your residential vision to life with precision and care.',
    },
    {
      icon: Factory,
      title: 'Commercial Construction',
      description:
        'Office buildings, retail spaces, and commercial complexes built to support your business goals and growth.',
    },
    {
      icon: Home,
      title: 'Custom Home Building',
      description:
        'Your dream home, designed and built exactly to your specifications with premium materials and craftsmanship.',
    },
    {
      icon: Wrench,
      title: 'Renovation & Remodeling',
      description:
        'Transform existing spaces with comprehensive renovation services that breathe new life into your property.',
    },
    {
      icon: Ruler,
      title: 'Design & Planning',
      description:
        'Expert architectural design and project planning services to ensure your vision is perfectly executed.',
    },
    {
      icon: ClipboardCheck,
      title: 'Project Management',
      description:
        'Complete oversight of your construction project from start to finish, ensuring timeline and budget adherence.',
    },
    {
      icon: HardHat,
      title: 'Site Development',
      description:
        'Professional site preparation, grading, and infrastructure development for construction projects of any scale.',
    },
    {
      icon: Paintbrush,
      title: 'Interior Finishing',
      description:
        'High-quality interior finishing services including flooring, painting, and custom millwork.',
    },
    {
      icon: Droplet,
      title: 'Plumbing Services',
      description:
        'Comprehensive plumbing installation and maintenance for residential and commercial properties.',
    },
    {
      icon: Zap,
      title: 'Electrical Systems',
      description:
        'Professional electrical installation and upgrades ensuring safety and compliance with all codes.',
    },
    {
      icon: TreePine,
      title: 'Landscaping',
      description:
        'Beautiful outdoor spaces that complement your construction project and enhance property value.',
    },
    {
      icon: Hammer,
      title: 'Structural Repairs',
      description:
        'Expert structural assessment and repair services to maintain the integrity of your building.',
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
      <section className="relative py-20 bg-[#0B1F3A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Services</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Comprehensive construction solutions backed by years of expertise and a commitment to excellence
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#0B1F3A] mb-4">
              What We Offer
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A complete range of construction services for residential and commercial projects
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#0B1F3A] mb-4">
              Our Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A streamlined approach to delivering exceptional results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="text-6xl font-bold text-[#F59E0B] opacity-20 mb-4">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold text-[#0B1F3A] mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0B1F3A] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Why Choose KVR?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div>
                <div className="text-4xl font-bold text-[#F59E0B] mb-2">15+</div>
                <p className="text-gray-300">Years of Experience</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-[#F59E0B] mb-2">500+</div>
                <p className="text-gray-300">Completed Projects</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-[#F59E0B] mb-2">98%</div>
                <p className="text-gray-300">Client Satisfaction</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
