import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, X, MapPin, Calendar, CheckCircle } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';
import SectionWrapper from '../components/SectionWrapper';
import PageHero from '../components/hero/PageHero';
import { supabase, Project } from '../lib/supabase';

const Projects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<'all' | 'completed' | 'ongoing'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  useEffect(() => {
    filterProjects();
  }, [activeFilter, projects]);

  const fetchProjects = async () => {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProjects(data || []);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterProjects = () => {
    if (activeFilter === 'all') {
      setFilteredProjects(projects);
    } else {
      setFilteredProjects(projects.filter((p) => p.status === activeFilter));
    }
  };

  const filters = [
    { key: 'all' as const, label: 'All Projects' },
    { key: 'completed' as const, label: 'Completed' },
    { key: 'ongoing' as const, label: 'Ongoing' },
  ];

  return (
    <div className="min-h-screen">
      <PageHero
        title="Our Portfolio"
        subtitle="Explore our masterfully crafted construction projects, showcasing our dedication to quality, innovation, and precision."
        backgroundImage="https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg"
      />

      {/* FILTER AND GRID SECTION */}
      <SectionWrapper bgWhite={false} className="min-h-screen">
        <div className="mb-14">
          <div className="flex items-center justify-center space-x-3 mb-8">
            <Filter className="h-5 w-5 text-accent-500" />
            <h2 className="text-2xl font-bold text-brand-900">Filter Portfolio</h2>
          </div>

          <div className="flex flex-wrap justify-center gap-2 sm:gap-4 bg-white/50 backdrop-blur-sm p-1.5 sm:p-2 rounded-2xl mx-auto max-w-fit shadow-inner">
            {filters.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`px-4 py-2 sm:px-8 sm:py-3 rounded-xl font-semibold text-sm sm:text-base transition-all duration-300 ${
                  activeFilter === filter.key
                    ? 'bg-accent-500 text-white shadow-glow scale-105'
                    : 'bg-transparent text-gray-600 hover:text-brand-900 hover:bg-white'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-gray-200 h-96 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          <>
            <AnimatePresence mode="wait">
              {filteredProjects.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="text-center py-20"
                >
                  <p className="text-2xl text-gray-500 font-medium">No projects found in this category.</p>
                </motion.div>
              ) : (
                <motion.div
                  key="grid"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                  <AnimatePresence>
                    {filteredProjects.map((project, index) => (
                      <motion.div 
                        key={project.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.4 }}
                      >
                         <ProjectCard 
                          project={project} 
                          index={index} 
                          onClick={() => setSelectedProject(project)} 
                        />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </SectionWrapper>

      {/* PROJECT DETAILS MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-brand-900/80 backdrop-blur-md z-[60]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-6 lg:p-12 pointer-events-none"
            >
              <div className="bg-white rounded-3xl overflow-hidden shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col pointer-events-auto relative">
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-6 right-6 z-10 bg-black/20 hover:bg-black/40 text-white p-2 rounded-full backdrop-blur-md transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
                
                <div className="w-full h-64 md:h-96 relative overflow-hidden flex-shrink-0">
                  <img 
                    src={selectedProject.image_url || 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg'} 
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8">
                    <span
                      className={`inline-flex items-center space-x-2 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-4 shadow-md backdrop-blur-md ${
                        selectedProject.status === 'completed'
                          ? 'bg-green-500/90 text-white'
                          : 'bg-accent-500/90 text-white'
                      }`}
                    >
                      {selectedProject.status === 'completed' && <CheckCircle className="w-4 h-4 mr-1"/>}
                      {selectedProject.status === 'completed' ? 'Completed' : 'Ongoing'}
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight drop-shadow-lg">{selectedProject.title}</h2>
                  </div>
                </div>

                <div className="p-6 md:p-10 overflow-y-auto">
                  <div className="flex flex-wrap gap-6 mb-8 pb-8 border-b border-gray-100 text-gray-600">
                    <div className="flex items-center space-x-3 bg-gray-50 px-5 py-3 rounded-xl">
                      <MapPin className="h-5 w-5 text-accent-500" />
                      <span className="font-medium">{selectedProject.location}</span>
                    </div>
                    <div className="flex items-center space-x-3 bg-gray-50 px-5 py-3 rounded-xl">
                      <Calendar className="h-5 w-5 text-accent-500" />
                      <span className="font-medium">Started: {new Date(selectedProject.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-brand-900 mb-4">Project Overview</h3>
                  <p className="text-lg text-gray-600 leading-relaxed max-w-4xl">
                    {selectedProject.description}
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Projects;
