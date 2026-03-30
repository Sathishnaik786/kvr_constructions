import { motion } from 'framer-motion';
import { ArrowRight, Building, Wrench, Award, CheckCircle2, MessageSquare, Briefcase, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import TestimonialCard from '../components/TestimonialCard';
import SectionWrapper from '../components/SectionWrapper';
import Container from '../components/Container';
import Hero from '../components/hero/Hero';
import { supabase, Project } from '../lib/supabase';
import { dummyProjects } from '../data/projectsData';

const Home = () => {
  const [featuredProjects, setFeaturedProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProjects();
  }, []);

  const fetchFeaturedProjects = async () => {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('status', 'completed')
        .order('created_at', { ascending: false })
        .limit(3);

      const remoteData = error || !data ? [] : data;
      // Use dummy projects if remote is empty to ensure a rich UI
      setFeaturedProjects(remoteData.length > 0 ? remoteData : dummyProjects.slice(0, 3));
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const services = [
    { icon: Building, title: 'Residential Construction', description: 'Expert construction services for your dream home.', image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg' },
    { icon: Briefcase, title: 'Commercial Projects', description: 'Professional commercial solutions meeting strict deadlines.', image: 'https://images.pexels.com/photos/1463917/pexels-photo-1463917.jpeg' },
    { icon: Wrench, title: 'Renovation & Remodeling', description: 'Transform existing spaces with our comprehensive renovations.', image: 'https://www.planradar.com/wp-content/uploads/2020/01/remodeling-app.png' },
    { icon: Award, title: 'Project Management', description: 'Oversight ensuring quality, safety, and timely delivery.', image: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg' },
  ];

  const testimonials = [
    { name: 'John Anderson', role: 'Homeowner', content: 'KVR Constructions transformed our vision into reality. Their attention to detail and professionalism is unmatched.', rating: 5 },
    { name: 'Sarah Mitchell', role: 'Business Owner', content: 'Outstanding work on our commercial building. They completed the project on time and within budget.', rating: 5 },
    { name: 'Michael Chen', role: 'Property Developer', content: 'The team at KVR is incredibly skilled. I highly recommend them for any construction project.', rating: 5 },
  ];



  const processSteps = [
    { title: 'Consultation', desc: 'Understanding your vision and requirements.' },
    { title: 'Planning', desc: 'Detailed architectural and structural plans.' },
    { title: 'Execution', desc: 'Expert construction with quality materials.' },
    { title: 'Delivery', desc: 'Final inspection and handing over the keys.' },
  ];

  return (
    <div className="min-h-screen">
      <Hero />

      {/* SERVICES SECTION (MITHRA INSPIRED) */}
      <SectionWrapper bgWhite={false}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* LEFT PANEL */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-4 bg-brand-900 rounded-3xl p-8 sm:p-10 md:p-12 text-white relative overflow-hidden flex flex-col justify-center shadow-xl group border border-white/10"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent-500/20 to-transparent z-0 group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-500/10 rounded-bl-full -z-10 blur-2xl" />

            <div className="relative z-10">
              <div className="inline-flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full mb-6 md:mb-8 border border-white/20">
                <span className="text-xs font-bold text-accent-500 tracking-wider uppercase">Our Expertise</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 md:mb-6 tracking-tight leading-tight">
                Premium Services Built For You.
              </h2>
              <p className="text-gray-300 text-base sm:text-lg mb-8 md:mb-10 leading-relaxed font-light">
                Comprehensive, high-end construction solutions tailored precisely to your unique requirements. We don't just build structures; we forge lasting legacies.
              </p>

              <ul className="space-y-5 mb-12">
                {[
                  'Advanced Architectural Engineering',
                  'Sustainable Building Practices',
                  'Rigorous Quality Assurance',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center text-gray-200">
                    <CheckCircle2 className="w-5 h-5 text-accent-500 mr-4 flex-shrink-0" />
                    <span className="text-[15px] font-medium tracking-wide">{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/services"
                className="inline-flex items-center space-x-2 text-white bg-accent-500 hover:bg-accent-600 px-8 py-4 rounded-xl font-bold transition-all duration-300 shadow-glow hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] hover:-translate-y-1 group/btn w-fit"
              >
                <span>Explore All Services</span>
                <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>

          {/* RIGHT CARDS */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2 border border-black/5 relative flex flex-col h-full"
              >
                <div className="relative h-48 sm:h-56 overflow-hidden flex-shrink-0">
                  <div className="absolute inset-0 bg-brand-900/10 z-10 group-hover:bg-brand-900/40 transition-colors duration-500" />
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-[0.22,1,0.36,1]"
                  />
                  <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-md p-3 rounded-xl shadow-lg group-hover:bg-accent-500 group-hover:text-white transition-colors duration-300 text-accent-600">
                    <service.icon className="w-6 h-6" />
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow bg-white">
                  <h3 className="text-xl md:text-2xl font-bold text-brand-900 mb-3 group-hover:text-accent-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-[15px] leading-relaxed flex-grow">
                    {service.description}
                  </p>
                  <Link
                    to="/services"
                    className="mt-6 inline-flex items-center space-x-2 text-sm font-bold text-brand-900 uppercase tracking-widest group-hover:text-accent-500 transition-colors"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </SectionWrapper>

      {/* PROCESS SECTION (NEW) */}
      <SectionWrapper bgWhite={true}>
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold text-brand-900 mb-6 tracking-tight">
            Our Proven Process
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            A seamless journey from your initial idea to the final structural masterpiece.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-1 bg-gradient-to-r from-accent-500/20 via-accent-500 to-accent-500/20 z-0"></div>

          {processSteps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="relative z-10 flex flex-col items-center text-center group"
            >
              <div className="w-24 h-24 rounded-full bg-white shadow-soft border-4 border-white flex items-center justify-center mb-6 group-hover:border-accent-500 group-hover:shadow-glow transition-all duration-300">
                <span className="text-3xl font-bold border-accent-500 text-brand-900 bg-clip-text">0{idx + 1}</span>
              </div>
              <h3 className="text-xl font-bold text-brand-900 mb-3">{step.title}</h3>
              <p className="text-gray-600">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* BEFORE / AFTER HIGHLIGHT (NEW) */}
      <SectionWrapper bgWhite={false} className="py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-900 mb-4 md:mb-6 tracking-tight">
              Transforming Visions Into Reality
            </h2>
            <p className="text-base sm:text-lg text-gray-600 mb-6 md:mb-8 leading-relaxed">
              We specialize in taking rough terrains and empty plots, transforming them into stunning architectural wonders. Experience the journey of creation with our expert team.
            </p>
            <ul className="space-y-3 sm:space-y-4 mb-8 md:mb-10">
              {['Meticulous Planning', 'Premium Materials', 'Flawless Execution'].map((item, idx) => (
                <li key={idx} className="flex items-center space-x-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent-500/20 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-accent-600" />
                  </span>
                  <span className="text-brand-900 font-medium text-sm sm:text-base">{item}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="inline-flex items-center space-x-2 text-accent-600 font-bold hover:text-accent-500 transition-colors group text-sm sm:text-base"
            >
              <span>Discuss Your Transformation</span>
              <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden shadow-2xl h-[300px] sm:h-[400px] group"
          >
            <div className="absolute inset-0 w-1/2 bg-[url('https://images.pexels.com/photos/1463917/pexels-photo-1463917.jpeg?auto=compress&cs=tinysrgb&w=800')] bg-cover bg-center border-r-[3px] border-white z-10" />
            <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/323774/pexels-photo-323774.jpeg?auto=compress&cs=tinysrgb&w=800')] bg-cover bg-center" />
            <div className="absolute top-2 sm:top-4 left-2 sm:left-4 z-20 bg-brand-900/80 backdrop-blur-sm text-white px-2 sm:px-3 py-1 rounded text-xs sm:text-sm font-semibold">Before</div>
            <div className="absolute top-2 sm:top-4 right-2 sm:right-4 z-20 bg-accent-500/90 backdrop-blur-sm text-white px-2 sm:px-3 py-1 rounded text-xs sm:text-sm font-semibold">After</div>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* FEATURED PROJECTS */}
      <SectionWrapper bgWhite={true}>
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl mb-6 md:mb-0">
            <h2 className="text-4xl md:text-5xl font-extrabold text-brand-900 mb-4 tracking-tight">
              Featured Signature Projects
            </h2>
            <p className="text-lg text-gray-600">
              A curated selection of our finest residential and commercial accomplishments.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center space-x-2 bg-brand-50 text-brand-900 px-6 py-3 rounded-lg font-semibold hover:bg-brand-100 transition-colors border border-brand-100"
          >
            <span>View All</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-gray-100 h-96 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        )}
      </SectionWrapper>

      {/* MID-PAGE CTA */}
      <section className="bg-brand-900 py-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[400px] sm:w-[800px] h-[400px] sm:h-[800px] bg-accent-500/10 rounded-full blur-[100px]" />
        <Container className="relative z-10 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-8">
          <div>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">Have a dream project in mind?</h3>
            <p className="text-gray-300 text-lg">Let our experts provide a free estimate and consultation.</p>
          </div>
          <Link
            to="/contact"
            className="flex-shrink-0 bg-accent-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-accent-600 transition-all duration-300 shadow-glow"
          >
            Get Your Free Estimate
          </Link>
        </Container>
      </section>

      {/* TESTIMONIALS */}
      <SectionWrapper bgWhite={false}>
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold text-brand-900 mb-6 tracking-tight">
            Client Testimonials
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Don't just take our word for it. Hear what our satisfied clients have to say about working with us.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} index={index} />
          ))}
        </div>
      </SectionWrapper>

      {/* FINAL CTA */}
      <section className="relative py-20 md:py-32 bg-brand-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.pexels.com/photos/224471/pexels-photo-224471.jpeg?auto=compress&cs=tinysrgb&w=1600')] bg-cover bg-center mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-brand-900/90 to-transparent" />

        <Container className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex p-3 sm:p-4 rounded-full bg-accent-500/20 mb-6 sm:mb-8 border border-accent-500/30">
              <MessageSquare className="h-8 w-8 sm:h-10 sm:w-10 text-accent-500" />
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-4 sm:mb-6 tracking-tight">
              Ready to Start Building?
            </h2>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-8 sm:mb-10 leading-relaxed font-light">
              Connect with our team today and let's discuss how we can bring your visionary construction project to life.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center space-x-3 bg-accent-500 text-white px-8 py-4 sm:px-10 sm:py-5 rounded-xl font-bold text-lg sm:text-xl hover:bg-accent-600 transition-all duration-300 shadow-[0_0_30px_rgba(245,158,11,0.4)] hover:shadow-[0_0_60px_rgba(245,158,11,0.6)] hover:-translate-y-2 w-full sm:w-auto justify-center"
            >
              <span>Contact Us Today</span>
              <ArrowRight className="h-5 w-5 sm:h-6 sm:w-6" />
            </Link>
          </motion.div>
        </Container>
      </section>
    </div>
  );
};

export default Home;
