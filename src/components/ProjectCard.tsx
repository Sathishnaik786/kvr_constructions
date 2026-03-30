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
      className={`relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2 border border-black/5 ${onClick ? 'cursor-pointer' : ''}`}
    >
      <img
        src={project.image_url || 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg'}
        alt={project.title}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-[0.22,1,0.36,1]"
      />
      
      {/* Default Subtle Gradient to ensure badges remain visible */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent z-10" />

      {/* Hover Dark Overlay */}
      <div className="absolute inset-0 bg-brand-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 flex flex-col justify-end p-8" />

      {/* Badges - Always Visible at Top */}
      <div className="absolute top-4 right-4 z-30 flex space-x-2">
        <span
          className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-md backdrop-blur-md ${
            project.status === 'completed'
              ? 'bg-green-500/90 text-white'
              : 'bg-accent-500/90 text-white'
          }`}
        >
          {project.status === 'completed' ? 'Completed' : 'Ongoing'}
        </span>
      </div>

      {/* Hover Content */}
      <div className="absolute inset-x-8 bottom-8 z-30 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-75">
        <h3 className="text-2xl font-bold text-white mb-2 leading-tight">
          {project.title}
        </h3>
        
        <div className="flex items-center space-x-4 text-sm text-gray-300 mb-4">
          <div className="flex items-center space-x-1">
            <MapPin className="h-4 w-4 text-accent-500" />
            <span className="font-medium">{project.location}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Calendar className="h-4 w-4 text-accent-500" />
            <span className="font-medium">{new Date(project.created_at).toLocaleDateString()}</span>
          </div>
        </div>
        
        <div className="inline-flex items-center space-x-2 text-accent-500 font-bold uppercase tracking-wide text-sm group/btn">
          <span>View Details</span>
          <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
