import { motion } from 'framer-motion';
import PageHero from '../components/hero/PageHero';
import Container from '../components/Container';
import { Briefcase, Users, Star } from 'lucide-react';

const Careers = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pb-20 bg-gray-50 min-h-screen"
    >
      <PageHero
        title="Careers at KVR"
        subtitle="Build your future while helping us build the world's most impressive structures"
        backgroundImage="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=2000"
      />

      <Container className="pt-24">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl font-bold text-brand-900 mb-6 tracking-tight">Join Our Team</h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            We are always on the lookout for talented, driven individuals who share our vision of engineering excellence.
            Explore our open positions and start your journey with us today.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-24">
          <div className="bg-white p-10 rounded-2xl shadow-premium border border-gray-100/50 text-center hover:-translate-y-2 transition-transform duration-500">
            <div className="w-20 h-20 bg-brand-50 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <Star className="w-10 h-10 text-accent-500" />
            </div>
            <h3 className="text-2xl font-bold text-brand-900 mb-4">Growth & Learning</h3>
            <p className="text-gray-600 leading-relaxed text-lg">Continuous professional development and skill enhancement opportunities.</p>
          </div>
          <div className="bg-white p-10 rounded-2xl shadow-premium border border-gray-100/50 text-center hover:-translate-y-2 transition-transform duration-500">
            <div className="w-20 h-20 bg-brand-50 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <Users className="w-10 h-10 text-accent-500" />
            </div>
            <h3 className="text-2xl font-bold text-brand-900 mb-4">Great Culture</h3>
            <p className="text-gray-600 leading-relaxed text-lg">A collaborative, inclusive, and high-performance work environment globally.</p>
          </div>
          <div className="bg-white p-10 rounded-2xl shadow-premium border border-gray-100/50 text-center hover:-translate-y-2 transition-transform duration-500">
            <div className="w-20 h-20 bg-brand-50 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <Briefcase className="w-10 h-10 text-accent-500" />
            </div>
            <h3 className="text-2xl font-bold text-brand-900 mb-4">Exciting Projects</h3>
            <p className="text-gray-600 leading-relaxed text-lg">Work directly on landmark residential, commercial, and industrial sites.</p>
          </div>
        </div>

        <div className="bg-[#1e3456] rounded-3xl p-12 lg:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl translate-y-1/3 -translate-x-1/2"></div>

          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 relative z-10 tracking-tight">No Open Positions Currently</h2>
          <p className="text-gray-300 mb-10 max-w-2xl mx-auto relative z-10 text-lg leading-relaxed">
            While we don't have any immediate openings, we are always accepting general applications from exceptional talent. Send us your resume to stay on our radar!
          </p>
          <a href="mailto:careers@kvrconstructions.com" className="inline-flex items-center space-x-2 bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-xl font-bold shadow-glow transition-all duration-300 relative z-10 text-lg">
            <span>Email Us Your Resume</span>
          </a>
        </div>
      </Container>
    </motion.div>
  );
};

export default Careers;
