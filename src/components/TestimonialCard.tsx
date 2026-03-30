import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

interface TestimonialCardProps {
  name: string;
  role: string;
  content: string;
  rating: number;
  index: number;
}

const TestimonialCard = ({ name, role, content, rating, index }: TestimonialCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      className="bg-white p-8 rounded-2xl shadow-soft hover:shadow-2xl transition-all duration-300 border border-black/5 flex flex-col h-full group"
    >
      <div className="flex items-center justify-between mb-8">
        <Quote className="h-10 w-10 text-accent-500/30 group-hover:text-accent-500 transition-colors duration-300" />
        <div className="flex space-x-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${
                i < rating ? 'text-accent-500 fill-accent-500' : 'text-gray-200'
              }`}
            />
          ))}
        </div>
      </div>

      <p className="text-gray-700 mb-8 leading-relaxed italic flex-grow text-lg">
        "{content}"
      </p>

      <div className="flex items-center space-x-4 pt-6 border-t border-gray-100">
        <div className="w-14 h-14 bg-gradient-to-br from-brand-900 to-brand-700 rounded-full flex items-center justify-center shadow-md">
          <span className="text-white font-bold text-xl">
            {name.charAt(0)}
          </span>
        </div>
        <div>
          <h4 className="font-bold text-brand-900">{name}</h4>
          <p className="text-sm text-accent-600 font-medium">{role}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;
