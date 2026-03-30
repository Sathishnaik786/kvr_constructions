import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface MegaMenuItem {
  label: string;
  description: string;
  href: string;
  icon?: React.ElementType;
}

export interface MegaMenuImageCard {
  title: string;
  image: string;
  link: string;
}

interface MegaMenuProps {
  items: MegaMenuItem[];
  isOpen: boolean;
  onClose?: () => void;
  imageCard?: MegaMenuImageCard;
}

export default function MegaMenu({ items, isOpen, onClose, imageCard }: MegaMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 15, rotateX: -10 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          exit={{ opacity: 0, y: 10, rotateX: -10 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformPerspective: 1000, transformOrigin: 'top' }}
          className="absolute top-full left-0 w-full z-50 pointer-events-auto"
        >
          <div className="max-w-[1200px] mx-auto bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100 mt-2">
            <div className="grid grid-cols-1 lg:grid-cols-3">
              <div className={`p-6 gap-4 grid ${imageCard ? 'col-span-2 grid-cols-2' : 'col-span-3 grid-cols-3'}`}>
                {items.map((item, idx) => (
                  <Link
                    key={idx}
                    to={item.href}
                    onClick={onClose}
                    className="group flex items-start p-4 hover:bg-brand-50 rounded-xl transition-colors duration-200"
                  >
                    {item.icon && (
                      <div className="flex-shrink-0 mt-1 mr-4 text-accent-500 group-hover:scale-110 transition-transform duration-300">
                        <item.icon className="w-6 h-6" />
                      </div>
                    )}
                    <div>
                      <h4 className="text-brand-900 font-bold mb-1 flex items-center group-hover:text-accent-600 transition-colors">
                        {item.label}
                        <ChevronRight className="w-4 h-4 ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                      </h4>
                      <p className="text-sm text-gray-500 leading-snug font-medium">
                        {item.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
              
              {imageCard && (
                <div className="col-span-1 border-l border-gray-100 p-6 flex flex-col">
                  <Link to={imageCard.link} onClick={onClose} className="group relative w-full h-full min-h-[250px] rounded-xl overflow-hidden shadow-lg block">
                    <img src={imageCard.image} alt={imageCard.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-brand-900/40 to-transparent"></div>
                    <div className="absolute bottom-6 left-6 right-6">
                      <h3 className="text-white text-2xl font-black mb-2 group-hover:text-accent-500 transition-colors">{imageCard.title}</h3>
                      <div className="flex items-center text-white/90 text-sm font-semibold group-hover:text-white transition-colors">
                        <span>Explore Now</span>
                        <ChevronRight className="w-4 h-4 ml-1 transform translate-x-0 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </div>
              )}
            </div>
            <div className="bg-brand-50/50 p-4 border-t border-gray-100 flex items-center justify-between">
               <div className="text-sm text-brand-900 font-bold">Have a strict timeline?</div>
               <Link to="/contact" onClick={onClose} className="text-sm text-accent-600 font-bold hover:text-accent-700 underline underline-offset-4 decoration-2">Get Priority Consultation</Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
