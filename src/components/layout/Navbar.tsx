import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Building2, Menu, X, ChevronDown, Download, Users, Lightbulb, Medal, Home, Factory, Wrench, Ruler, HardHat, Target, ListChecks, Star, Phone, MapPin, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Container from '../Container';
import MegaMenu, { MegaMenuItem } from './MegaMenu';

const companyMenu: MegaMenuItem[] = [
  { label: 'About Us', description: 'Our legacy and founding principles', href: '/about', icon: Users },
  { label: 'Vision & Mission', description: 'What drives us forward', href: '/about', icon: Lightbulb },
  { label: 'Leadership', description: 'The experts behind our success', href: '/about', icon: Target },
  { label: 'Infrastructure', description: 'Our state-of-the-art facilities', href: '/about', icon: Building2 },
  { label: 'Awards', description: 'Recognitions and achievements', href: '/about', icon: Medal },
];

const servicesMenu: MegaMenuItem[] = [
  { label: 'Residential Construction', description: 'Custom homes and housing developments', href: '/services', icon: Home },
  { label: 'Commercial Construction', description: 'Offices, retail, and complexes', href: '/services', icon: Building2 },
  { label: 'Industrial Projects', description: 'Warehouses and manufacturing plants', href: '/services', icon: Factory },
  { label: 'Interior Design', description: 'Premium interior finishing', href: '/services', icon: Ruler },
  { label: 'Renovation', description: 'Transforming existing spaces', href: '/services', icon: Wrench },
];

const projectsMenu: MegaMenuItem[] = [
  { label: 'Completed Projects', description: 'Browse our finished masterpieces', href: '/projects', icon: ListChecks },
  { label: 'Ongoing Projects', description: 'See what we are building right now', href: '/projects', icon: HardHat },
  { label: 'Featured Projects', description: 'Our award-winning signature builds', href: '/projects', icon: Star },
];



export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const toggleMegaMenu = (menuName: string) => {
    setActiveMenu(activeMenu === menuName ? null : menuName);
  };

  const navLinks = [
    {
      name: 'Our Company',
      items: companyMenu,
      imageCard: {
        title: 'Building the Future Together',
        image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
        link: '/about'
      }
    },
    {
      name: 'Our Services',
      items: servicesMenu,
      imageCard: {
        title: 'End-to-End Engineering',
        image: 'https://images.pexels.com/photos/585419/pexels-photo-585419.jpeg?auto=compress&cs=tinysrgb&w=800',
        link: '/services'
      }
    },
    {
      name: 'Our Projects',
      items: projectsMenu,
      imageCard: {
        title: 'Award-Winning Architecture',
        image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800',
        link: '/projects'
      }
    },
    { name: 'News & Insights', path: '/news' },
    { name: 'Careers', path: '/careers' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed w-full z-50 transition-all duration-300 border-b border-white/10 ${isScrolled ? 'bg-[#1e3456] shadow-lg py-3' : 'bg-transparent py-3 md:py-4'
        }`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center z-50 flex-shrink-0 group">
          <img 
            src="/logo.png" 
            alt="KVR Logo" 
            className="h-[40px] md:h-[45px] lg:h-[50px] w-auto object-contain opacity-90 group-hover:opacity-100 transition-all duration-300" 
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center justify-center flex-grow mx-4 lg:mx-6 space-x-4 lg:space-x-6 whitespace-nowrap">
          {navLinks.map((link) => (
            <div
              key={link.name}
              className="static group"
              onMouseEnter={() => link.items && setActiveMenu(link.name)}
              onMouseLeave={() => link.items && setActiveMenu(null)}
            >
              {link.items ? (
                <>
                  <button className="font-semibold text-[15px] tracking-wide transition-colors flex items-center text-white hover:text-gray-300">
                    {link.name}
                  </button>

                  <div className="pointer-events-none group-hover:pointer-events-auto">
                    <MegaMenu
                      items={link.items}
                      isOpen={activeMenu === link.name}
                      onClose={() => setActiveMenu(null)}
                      imageCard={link.imageCard}
                    />
                  </div>
                </>
              ) : (
                <Link
                  to={link.path}
                  className="font-semibold text-[13px] lg:text-[14px] tracking-wide transition-colors text-white hover:text-gray-300"
                >
                  {link.name}
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* Call to Actions (Desktop) */}
        <div className="hidden lg:flex items-center space-x-2 lg:space-x-3 flex-shrink-0 whitespace-nowrap">
          <a
            href="#"
            className="bg-[#0f62fe] hover:bg-blue-700 text-white px-4 lg:px-5 py-2 lg:py-2.5 rounded font-semibold text-[12px] lg:text-[14px] transition-colors shadow-sm"
          >
            Download Brochure
          </a>
          <Link
            to="/contact"
            className="bg-[#0b1b36] hover:bg-[#1a2d48] border-none text-white px-5 lg:px-6 py-2 lg:py-2.5 rounded font-semibold text-[12px] lg:text-[14px] transition-colors shadow-sm"
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={`lg:hidden p-2 rounded-lg relative z-50 transition-colors ${isScrolled ? 'text-white hover:bg-white/10' : 'text-white hover:bg-black/20 backdrop-blur-sm border border-white/20'
            }`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu (Drawer) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-brand-900/40 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-[85%] sm:w-[400px] bg-white z-50 overflow-y-auto shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-gray-100 mt-20">
                <h3 className="text-xl font-black text-brand-900 mb-6">Menu</h3>
                <nav className="flex flex-col space-y-2">
                  {navLinks.map((link) => (
                    <div key={link.name}>
                      {link.items ? (
                        <>
                          <button
                            onClick={() => toggleMegaMenu(link.name)}
                            className="w-full flex items-center justify-between py-3 px-4 rounded-xl text-left font-bold text-gray-800 hover:bg-brand-50 transition-colors"
                          >
                            <span>{link.name}</span>
                            <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${activeMenu === link.name ? 'rotate-180 text-accent-500' : 'text-gray-400'}`} />
                          </button>
                          <AnimatePresence>
                            {activeMenu === link.name && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden bg-gray-50 rounded-xl mt-1"
                              >
                                {link.items.map((item, idx) => (
                                  <Link
                                    key={idx}
                                    to={item.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="block p-4 pl-8 border-b border-gray-100 last:border-0 hover:bg-brand-100 transition-colors"
                                  >
                                    <h4 className="font-bold text-brand-900 mb-1 flex items-center">
                                      {item.icon && <item.icon className="w-4 h-4 mr-2 text-accent-500" />}
                                      {item.label}
                                    </h4>
                                    <p className="text-xs text-gray-500 font-medium pl-6">{item.description}</p>
                                  </Link>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </>
                      ) : (
                        <Link
                          to={link.path}
                          className="block py-3 px-4 rounded-xl font-bold text-gray-800 hover:bg-brand-50 hover:text-accent-600 transition-colors"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {link.name}
                        </Link>
                      )}
                    </div>
                  ))}
                </nav>
              </div>

              <div className="p-6 mt-auto bg-gray-50 flex flex-col space-y-4">
                <Link
                  to="/contact"
                  className="w-full text-center py-4 rounded-xl border-2 border-brand-900 text-brand-900 font-bold hover:bg-brand-900 hover:text-white transition-colors"
                >
                  Contact Us
                </Link>
                <a
                  href="#"
                  className="w-full text-center py-4 rounded-xl bg-accent-500 text-white font-bold shadow-glow flex justify-center items-center space-x-2"
                >
                  <Download className="w-5 h-5" />
                  <span>Download Brochure</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
