import { motion } from 'framer-motion';
import PageHero from '../components/hero/PageHero';
import Container from '../components/Container';

const News = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pb-20 bg-gray-50 min-h-screen"
    >
      <PageHero
        title="News & Insights"
        subtitle="Stay updated with the latest trends and breakthroughs from KVR Constructions"
        backgroundImage="https://images.pexels.com/photos/585419/pexels-photo-585419.jpeg"
      />
      <Container className="pt-24 pb-12">
        <div className="text-center max-w-3xl mx-auto">
          <div className="w-20 h-20 bg-accent-500/10 rounded-full flex items-center justify-center mx-auto mb-8">
            <svg className="w-10 h-10 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
          </div>
          <h2 className="text-4xl font-bold text-brand-900 mb-6 tracking-tight">Latest Updates Coming Soon</h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            We are currently compiling our latest news, project highlights, and industry insights. 
            Check back soon to discover how we are shaping the future of construction.
          </p>
        </div>
      </Container>
    </motion.div>
  );
};

export default News;
