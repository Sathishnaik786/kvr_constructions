import { motion } from 'framer-motion';
import { MapPin, Calendar } from 'lucide-react';
import { Project } from '../lib/supabase';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 group"
    >
      <div className="relative overflow-hidden h-64">
        <img
          src={project.image_url || 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg'}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4">
          <span
            className={`px-4 py-1 rounded-full text-sm font-semibold ${
              project.status === 'completed'
                ? 'bg-green-500 text-white'
                : 'bg-[#F59E0B] text-white'
            }`}
          >
            {project.status === 'completed' ? 'Completed' : 'Ongoing'}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold text-[#0B1F3A] mb-3 group-hover:text-[#F59E0B] transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
          {project.description}
        </p>

        <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-200">
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4 text-[#F59E0B]" />
            <span>{project.location}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-[#F59E0B]" />
            <span>{new Date(project.created_at).toLocaleDateString()}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
