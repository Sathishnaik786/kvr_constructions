import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, ArrowRight, Youtube } from 'lucide-react';
import { XIcon } from './icons/XIcon';
import { Link } from 'react-router-dom';
import Container from './Container';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-900 border-t border-white/5 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-px bg-gradient-to-r from-transparent via-accent-500/50 to-transparent" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent-500/5 rounded-full blur-[120px] pointer-events-none" />

      <Container className="pt-12 md:pt-20 pb-8 md:pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-10 md:mb-16">
          <div className="col-span-1 sm:col-span-2 flex flex-col items-start gap-4">
            <Link to="/" className="inline-block group cursor-pointer block">
              <img
                src="/logo.png"
                alt="KVR Logo"
                className="w-60 md:w-60 h-auto object-contain object-left opacity-90 hover:scale-105 group-hover:opacity-100 transition-all duration-300 transform origin-left"
              />
            </Link>
            <p className="text-gray-400 max-w-md leading-relaxed text-sm md:text-base mt-2">
              Building dreams into reality with excellence, integrity, and innovation.
              Your trusted partner for residential and commercial construction needs.
            </p>
            <div className="flex space-x-4">
              {[
                { Icon: Instagram, href: 'https://www.instagram.com' },
                { Icon: Facebook, href: 'https://www.facebook.com' },
                { Icon: Linkedin, href: 'https://www.linkedin.com' },
                { Icon: XIcon, href: 'https://twitter.com' },
                { Icon: Youtube, href: 'https://www.youtube.com' }
              ].map(({ Icon, href }, idx) => (
                <a
                  key={idx}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/5 p-3 rounded-full text-gray-300 hover:bg-white hover:text-black hover:scale-110 hover:shadow-glow transition-all duration-300"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 text-lg tracking-wide">Quick Links</h3>
            <ul className="space-y-3">
              {['Home', 'About', 'Services', 'Projects', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    className="text-gray-400 hover:text-accent-500 transition-colors inline-flex items-center group text-sm md:text-base"
                  >
                    <ArrowRight className="h-4 w-4 mr-2 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    <span>{item}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 text-lg tracking-wide">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-4 group cursor-pointer">
                <div className="bg-white/5 p-2 rounded-lg group-hover:bg-accent-500/20 transition-colors flex-shrink-0">
                  <MapPin className="h-5 w-5 text-accent-500" />
                </div>
                <span className="text-sm text-gray-400 mt-1 hover:text-white transition-colors leading-relaxed pr-2">
                  Unit No:709, 7th Floor, Asian Sun City, B Block Forest Dept.Colony, Kondapur, Near AMB Mall Hyderabad, Telangana, 500084, India
                </span>
              </li>
              <li className="flex items-center space-x-4 group cursor-pointer">
                <div className="bg-white/5 p-2 rounded-lg group-hover:bg-accent-500/20 transition-colors">
                  <Phone className="h-5 w-5 text-accent-500" />
                </div>
                <span className="text-sm text-gray-400 hover:text-white transition-colors">+91 8098364726</span>
              </li>
              <li className="flex items-center space-x-4 group cursor-pointer">
                <div className="bg-white/5 p-2 rounded-lg group-hover:bg-accent-500/20 transition-colors">
                  <Mail className="h-5 w-5 text-accent-500" />
                </div>
                <span className="text-sm text-gray-400 hover:text-white transition-colors">info@kvrconstructions.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center z-10 relative">
          <p className="text-gray-500 text-xs sm:text-sm mb-4 md:mb-0 text-center md:text-left">
            &copy; {currentYear} KVR Constructions. All rights reserved.
          </p>
          <div className="flex space-x-4 sm:space-x-6 text-xs sm:text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </Container>

      {/* Global Fixed Call Button */}
      <a
        href="tel:+918098364726"
        className="fixed bottom-[90px] right-6 z-50 bg-brand-900 text-white p-3.5 rounded-full shadow-2xl hover:scale-110 hover:bg-accent-500 hover:shadow-glow transition-all duration-300 flex items-center justify-center cursor-pointer outline outline-2 outline-white/20 outline-offset-0"
        aria-label="Call Us"
      >
        <Phone className="w-7 h-7" />
      </a>

      {/* Global Fixed Custom WhatsApp Icon */}
      <a
        href="https://wa.me/918098364726"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 hover:scale-110 transition-transform duration-300 flex items-center justify-center cursor-pointer drop-shadow-2xl rounded-full"
        aria-label="Chat on WhatsApp"
      >
        <img src="/whatsup.png" alt="WhatsApp" className="w-[60px] h-[60px] object-contain select-none pointer-events-none rounded-full" />
      </a>
    </footer>
  );
};

export default Footer;
