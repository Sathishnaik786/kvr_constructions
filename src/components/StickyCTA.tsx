import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const StickyCTA = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.5 }}
      className="fixed bottom-6 right-6 z-50 md:hidden"
    >
      <a 
        href="https://wa.me/1234567890" 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-full shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:scale-110 active:scale-95 transition-all duration-300"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
    </motion.div>
  );
};

export default StickyCTA;
