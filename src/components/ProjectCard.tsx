import { motion } from 'framer-motion';
import { MapPin, Calendar, ArrowRight } from 'lucide-react';
import { Project } from '../lib/supabase';

interface ProjectCardProps {
  project: Project;
  index: number;
  onClick?: () => void;
}

const ProjectCard = ({ project, index, onClick }: ProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      onClick={onClick}
      className={`bg-white rounded-[20px] overflow-hidden shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(0,30,60,0.2)] transition-all duration-500 group hover:-translate-y-3 border border-gray-100 flex flex-col h-full ${onClick ? 'cursor-pointer' : ''}`}
    >
      {/* Upper Image Block */}
      <div className="relative w-full aspect-video overflow-hidden flex-shrink-0">
        <img
          src={project.image_url || 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg'}
          alt={project.title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        
        {/* Subtle Gradient to ensure badges aren't lost on white images */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/40 to-transparent z-10" />

        {/* Badges - Always Visible at Top */}
        <div className="absolute top-4 right-4 z-20 flex space-x-2">
          <span
            className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-md backdrop-blur-md ${
              project.status === 'completed'
                ? 'bg-green-500/90 text-white'
                : 'bg-accent-500/90 text-white'
            }`}
          >
            {project.status === 'completed' ? 'Completed' : 'Current'}
          </span>
        </div>
      </div>
      
      {/* Lower Static Content Block */}
      <div className="p-5 flex-1 flex flex-col bg-white">
        <h3 className="text-lg md:text-xl font-bold text-brand-900 mb-3 leading-tight group-hover:text-accent-600 transition-colors">
          {project.title}
        </h3>
        
        <div className="flex flex-col space-y-2 text-xs md:text-sm text-gray-500 mb-5 flex-1">
          <div className="flex items-center space-x-2.5">
            <div className="bg-brand-50 p-1.5 rounded-md text-accent-500">
              <MapPin className="h-3.5 w-3.5" />
            </div>
            <span className="font-medium text-gray-600 line-clamp-1">{project.location}</span>
          </div>
          <div className="flex items-center space-x-2.5">
            <div className="bg-brand-50 p-1.5 rounded-md text-accent-500">
              <Calendar className="h-3.5 w-3.5" />
            </div>
            <span className="font-medium text-gray-600">Built {new Date(project.created_at).toLocaleDateString()}</span>
          </div>
        </div>
        
        <div className="inline-flex items-center space-x-2 text-brand-900 font-bold uppercase tracking-wider text-[11px] md:text-xs mt-auto group-hover:text-accent-600 transition-colors pt-4 border-t border-gray-100">
          <span>View Details</span>
          <ArrowRight className="h-4 w-4 group-hover:translate-x-2 transition-transform duration-300" />
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
