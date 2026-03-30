import { motion } from 'framer-motion';
import { Video as LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  icon: typeof LucideIcon;
  title: string;
  description: string;
  index: number;
}

const ServiceCard = ({ icon: Icon, title, description, index }: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      className="bg-white p-8 rounded-2xl shadow-soft hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2 border border-black/5 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-accent-500/5 rounded-bl-full -z-10 transition-transform duration-500 group-hover:scale-150" />
      
      <div className="mb-6 relative">
        <div className="inline-flex p-4 bg-accent-500/10 rounded-xl group-hover:bg-accent-500 transition-colors duration-300">
          <Icon className="h-8 w-8 text-accent-600 group-hover:text-white transition-colors duration-300" />
        </div>
      </div>

      <h3 className="text-xl font-bold text-brand-900 mb-4 group-hover:text-accent-600 transition-colors">
        {title}
      </h3>

      <p className="text-gray-600 leading-relaxed group-hover:text-brand-700 transition-colors">
        {description}
      </p>
    </motion.div>
  );
};

export default ServiceCard;
