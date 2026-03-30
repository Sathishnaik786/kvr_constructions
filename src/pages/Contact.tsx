import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle, MessageSquare } from 'lucide-react';
import { supabase } from '../lib/supabase';
import SectionWrapper from '../components/SectionWrapper';
import PageHero from '../components/hero/PageHero';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
    project_type: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const { error: submitError } = await supabase.from('leads').insert([formData]);

      if (submitError) throw submitError;

      setSuccess(true);
      setFormData({
        name: '',
        phone: '',
        message: '',
        project_type: '',
      });

      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      console.error('Error submitting form:', err);
      setError('Failed to submit form. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Headquarters',
      details: 'Unit No:709, 7th Floor, Asian Sun City, B Block Forest Dept.Colony, Kondapur, Near AMB Mall Hyderabad, Telangana, 500084, India',
    },
    {
      icon: Phone,
      title: 'Direct Line',
      details: '+1 (800) 555-BUILD',
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: 'projects@kvrconstructions.com',
    },
  ];

  const projectTypes = [
    'Residential Construction',
    'Commercial Construction',
    'High-end Renovation',
    'Custom Luxury Home',
    'Architectural Consultation',
  ];

  return (
    <div className="min-h-screen">
      <PageHero
        title="Let's Build Together"
        subtitle="We are ready to bring your vision to life. Reach out to our expert team to discuss your next big venture."
        backgroundImage="https://images.pexels.com/photos/323772/pexels-photo-323772.jpeg"
      />

      <SectionWrapper bgWhite={false}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {contactInfo.map((info, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="bg-white p-10 rounded-2xl shadow-soft hover:shadow-2xl transition-all duration-300 group border border-black/5"
            >
              <div className="inline-flex p-4 bg-accent-500/10 rounded-xl mb-6 group-hover:bg-accent-500 transition-colors duration-300">
                <info.icon className="h-8 w-8 text-accent-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-brand-900 mb-3">{info.title}</h3>
              <p className="text-gray-600 font-medium">{info.details}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-start relative">
          {/* Ambient Glow for Glassmorphism */}
          <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl -z-10 transform -translate-y-1/2" />
          
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white/60 backdrop-blur-xl p-6 sm:p-8 md:p-14 rounded-3xl shadow-xl border border-white/50 relative overflow-hidden"
          >
            {/* Form Background Accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-500/10 rounded-bl-full -z-10 pointer-events-none" />

            <div className="flex items-center space-x-3 sm:space-x-4 mb-8 sm:mb-10">
              <div className="p-2 sm:p-3 bg-white/80 rounded-lg shadow-sm">
                <MessageSquare className="h-6 w-6 sm:h-8 sm:w-8 text-brand-900" />
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-900 tracking-tight">Send a Request</h2>
            </div>

            {success && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-8 p-6 bg-green-50/50 border border-green-200 rounded-xl flex items-center space-x-4 text-green-800 shadow-sm"
              >
                <div className="p-2 bg-green-100 rounded-full shrink-0">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h4 className="font-bold text-green-900">Request Sent Successfully!</h4>
                  <p className="text-sm">Our team will get back to you within 24 hours.</p>
                </div>
              </motion.div>
            )}

            {error && (
              <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-xl text-red-800 flex items-center shadow-sm">
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Floating Label Input Group */}
              <div className="relative group">
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="peer w-full px-5 py-4 rounded-xl border-2 border-gray-100 bg-gray-50 focus:bg-white focus:border-accent-500 text-brand-900 outline-none transition-all duration-300 placeholder-transparent focus:shadow-[0_0_15px_rgba(245,158,11,0.1)]"
                  placeholder="Your Name"
                />
                <label 
                  htmlFor="name" 
                  className="absolute left-5 top-4 text-gray-500 text-base font-medium transition-all duration-300 peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:bg-white peer-focus:px-2 peer-focus:text-accent-600 peer-valid:-top-2.5 peer-valid:text-xs peer-valid:bg-white peer-valid:px-2"
                >
                  Your Full Name
                </label>
              </div>

              <div className="relative group">
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="peer w-full px-5 py-4 rounded-xl border-2 border-gray-100 bg-gray-50 focus:bg-white focus:border-accent-500 text-brand-900 outline-none transition-all duration-300 placeholder-transparent focus:shadow-[0_0_15px_rgba(245,158,11,0.1)]"
                  placeholder="Phone Number"
                />
                <label 
                  htmlFor="phone" 
                  className="absolute left-5 top-4 text-gray-500 text-base font-medium transition-all duration-300 peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:bg-white peer-focus:px-2 peer-focus:text-accent-600 peer-valid:-top-2.5 peer-valid:text-xs peer-valid:bg-white peer-valid:px-2"
                >
                  Phone Number
                </label>
              </div>

              <div className="relative group">
                <select
                  id="project_type"
                  name="project_type"
                  value={formData.project_type}
                  onChange={handleChange}
                  className="peer w-full px-5 py-4 rounded-xl border-2 border-gray-100 bg-gray-50 focus:bg-white focus:border-accent-500 text-brand-900 outline-none transition-all duration-300 appearance-none focus:shadow-[0_0_15px_rgba(245,158,11,0.1)]"
                >
                  <option value="" disabled className="text-gray-400">Select Project Type</option>
                  {projectTypes.map((type) => (
                    <option key={type} value={type} className="text-gray-800">
                      {type}
                    </option>
                  ))}
                </select>
                {/* Custom arrow for select */}
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-5 text-gray-500">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
              </div>

              <div className="relative group">
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="peer w-full px-5 py-4 rounded-xl border-2 border-gray-100 bg-gray-50 focus:bg-white focus:border-accent-500 text-brand-900 outline-none transition-all duration-300 placeholder-transparent resize-none focus:shadow-[0_0_15px_rgba(245,158,11,0.1)]"
                  placeholder="Tell us about your project..."
                />
                <label 
                  htmlFor="message" 
                  className="absolute left-5 top-4 text-gray-500 text-base font-medium transition-all duration-300 peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:bg-white peer-focus:px-2 peer-focus:text-accent-600 peer-valid:-top-2.5 peer-valid:text-xs peer-valid:bg-white peer-valid:px-2"
                >
                  Tell us about your project
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-brand-900 text-white px-8 py-5 rounded-xl font-bold text-lg hover:bg-brand-800 transition-all duration-300 shadow-lg hover:shadow-2xl disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center space-x-3 group/btn"
              >
                {loading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Processing...</span>
                  </div>
                ) : (
                  <>
                    <span>Submit Inquiry</span>
                    <Send className="h-5 w-5 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-full min-h-[350px] sm:min-h-[500px] lg:min-h-full rounded-3xl overflow-hidden shadow-soft border border-black/5 relative"
          >
            <iframe
              src="https://maps.google.com/maps?q=Asian+Sun+City,+Kondapur,+Hyderabad,+Telangana&t=m&z=15&output=embed&iwloc=near"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="KVR Constructions Location"
              className="grayscale hover:grayscale-0 transition-all duration-700 w-full h-full"
            />
          </motion.div>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default Contact;
