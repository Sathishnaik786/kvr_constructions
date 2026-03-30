import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { 
  Calendar, 
  User, 
  Tag, 
  Facebook, 
  X, 
  Linkedin, 
  ArrowRight
} from 'lucide-react';
import { XIcon } from '../components/icons/XIcon';
import PageHero from '../components/hero/PageHero';
import SectionWrapper from '../components/SectionWrapper';
import { newsPosts, NewsPost } from '../data/newsData';

const News = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedPost, setSelectedPost] = useState<NewsPost | null>(null);

  const categories = ['All', ...Array.from(new Set(newsPosts.map(post => post.category)))];

  const filteredPosts = activeCategory === 'All' 
    ? newsPosts 
    : newsPosts.filter(post => post.category === activeCategory);

  const shareOnSocial = (platform: string, postTitle: string) => {
    const url = window.location.href;
    const text = encodeURIComponent(`Check out this news from KVR Constructions: ${postTitle}`);
    let shareUrl = '';

    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${text}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
        break;
    }

    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
  };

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

      <SectionWrapper bgWhite={false} className="py-12">
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center mb-16 gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full text-sm font-bold tracking-wide transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-accent-500 text-white shadow-lg'
                  : 'bg-white text-brand-900 hover:bg-brand-50 border border-gray-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col h-full group border border-gray-100"
              >
                {/* Image Section */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-accent-500 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-sm shadow-lg">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8 flex-1 flex flex-col">
                  {/* Meta */}
                  <div className="flex items-center space-x-4 text-xs text-gray-500 mb-4 font-medium">
                    <div className="flex items-center space-x-1.5">
                      <Calendar className="w-4 h-4 text-accent-500" />
                      <span>{post.date}</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center space-x-1.5">
                      <User className="w-4 h-4 text-accent-500" />
                      <span>{post.author}</span>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-brand-900 mb-4 tracking-tight group-hover:text-accent-600 transition-colors cursor-pointer"
                    onClick={() => setSelectedPost(post)}
                  >
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 line-clamp-3 text-lg leading-relaxed flex-1">
                    {post.excerpt}
                  </p>

                  <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                    <button 
                      onClick={() => setSelectedPost(post)}
                      className="text-brand-900 font-bold uppercase tracking-wider text-xs flex items-center space-x-2 group/btn hover:text-accent-600 transition-colors"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1.5 transition-transform" />
                    </button>

                    <div className="flex items-center space-x-3">
                      <button 
                        onClick={() => shareOnSocial('facebook', post.title)}
                        className="text-gray-400 hover:text-[#1877F2] transition-colors"
                        title="Share on Facebook"
                      >
                        <Facebook className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => shareOnSocial('twitter', post.title)}
                        className="text-gray-400 hover:text-black transition-colors"
                        title="Share on X"
                      >
                        <XIcon className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => shareOnSocial('linkedin', post.title)}
                        className="text-gray-400 hover:text-[#0A66C2] transition-colors"
                        title="Share on LinkedIn"
                      >
                        <Linkedin className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </SectionWrapper>

      {/* Post Modal */}
      <AnimatePresence>
        {selectedPost && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPost(null)}
              className="fixed inset-0 bg-brand-900/90 backdrop-blur-md z-[60]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 30, stiffness: 350 }}
              className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-12 pointer-events-none"
            >
              <div className="bg-white rounded-[32px] overflow-hidden shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col pointer-events-auto relative">
                <button 
                  onClick={() => setSelectedPost(null)}
                  className="absolute top-6 right-6 z-10 bg-black/30 hover:bg-black/60 text-white p-3 rounded-full backdrop-blur-md transition-all duration-300 hover:scale-110 shadow-lg"
                >
                  <X className="w-6 h-6" />
                </button>
                
                <div className="w-full h-72 md:h-[450px] relative flex-shrink-0">
                  <img 
                    src={selectedPost.image}
                    alt={selectedPost.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-10 left-10 right-10">
                    <span className="bg-accent-500 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6 inline-block">
                      {selectedPost.category}
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">{selectedPost.title}</h2>
                  </div>
                </div>

                <div className="p-10 md:p-16 overflow-y-auto">
                  <div className="flex flex-wrap items-center gap-8 mb-12 pb-8 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="bg-accent-50 p-2.5 rounded-xl">
                        <Calendar className="w-5 h-5 text-accent-500" />
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest leading-none mb-1">Published</p>
                        <p className="font-bold text-brand-900">{selectedPost.date}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <div className="bg-accent-50 p-2.5 rounded-xl">
                        <User className="w-5 h-5 text-accent-500" />
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest leading-none mb-1">Author</p>
                        <p className="font-bold text-brand-900">{selectedPost.author}</p>
                      </div>
                    </div>

                    <div className="ml-auto hidden sm:flex items-center space-x-4">
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mr-2">Share Article</p>
                      <button onClick={() => shareOnSocial('facebook', selectedPost.title)} className="p-3 bg-gray-50 rounded-full hover:bg-[#1877F2] hover:text-white transition-all text-gray-400"><Facebook className="w-5 h-5"/></button>
                      <button onClick={() => shareOnSocial('twitter', selectedPost.title)} className="p-3 bg-gray-50 rounded-full hover:bg-black hover:text-white transition-all text-gray-400"><X className="w-5 h-5"/></button>
                      <button onClick={() => shareOnSocial('linkedin', selectedPost.title)} className="p-3 bg-gray-50 rounded-full hover:bg-[#0A66C2] hover:text-white transition-all text-gray-400"><Linkedin className="w-5 h-5"/></button>
                    </div>
                  </div>

                  <div className="prose prose-xl prose-brand max-w-none">
                    <p className="text-2xl font-medium text-gray-800 mb-8 leading-relaxed italic border-l-4 border-accent-500 pl-8">
                      {selectedPost.excerpt}
                    </p>
                    <div className="text-lg text-gray-600 leading-relaxed space-y-6">
                      {selectedPost.content}
                    </div>
                  </div>

                  <div className="mt-16 pt-10 border-t border-gray-100">
                    <div className="flex items-center space-x-3">
                      <Tag className="w-5 h-5 text-accent-500" />
                      <div className="flex flex-wrap gap-2">
                        {selectedPost.tags.map(tag => (
                          <span key={tag} className="text-xs font-bold bg-gray-100 text-gray-500 px-4 py-1.5 rounded-full hover:bg-brand-900 hover:text-white transition-colors cursor-pointer capitalize">
                            #{tag.replace(/\s+/g, '')}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default News;
