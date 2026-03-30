import { motion } from 'framer-motion';
import { Video as LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
}

const ServiceCard = ({ icon: Icon, title, description, index }: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2"
    >
      <div className="mb-6">
        <div className="inline-flex p-4 bg-[#F59E0B] bg-opacity-10 rounded-lg group-hover:bg-[#F59E0B] transition-colors">
          <Icon className="h-8 w-8 text-[#F59E0B] group-hover:text-white transition-colors" />
        </div>
      </div>

      <h3 className="text-xl font-bold text-[#0B1F3A] mb-3 group-hover:text-[#F59E0B] transition-colors">
        {title}
      </h3>

      <p className="text-gray-600 leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
};

export default ServiceCard;
