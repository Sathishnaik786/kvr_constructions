import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, CheckCircle, Clock, Globe, ArrowRight, Instagram, Facebook, Linkedin } from 'lucide-react';
import { XIcon } from '../components/icons/XIcon';
import { supabase } from '../lib/supabase';
import PageHero from '../components/hero/PageHero';
import Container from '../components/Container';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
    project_type: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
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
    } finally {
      setLoading(false);
    }
  };

  const contactMethods = [
    {
      icon: Phone,
      label: 'Call Us Directly',
      value: '+91 8098364726',
      subValue: 'Mon-Sat, 9AM - 7PM',
      href: 'tel:+918098364726',
      color: 'bg-blue-500'
    },
    {
      icon: Mail,
      label: 'Email Inquiry',
      value: 'info@kvrconstructions.com',
      subValue: 'Response within 24hrs',
      href: 'mailto:[EMAIL_ADDRESS]',
      color: 'bg-purple-500'
    },
    {
      icon: MapPin,
      label: 'Visit Office',
      value: 'Kondapur, Hyderabad',
      subValue: 'Asian Sun City, Unit 709',
      href: '#map',
      color: 'bg-emerald-500'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <PageHero
        title="Get In Touch"
        subtitle="Your vision deserves the precision of KVR. Let's start the conversation about your next landmark project."
        backgroundImage="https://images.pexels.com/photos/323772/pexels-photo-323772.jpeg"
      />

      <Container className="relative -mt-24 z-20 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* Left Column: Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 bg-brand-900 rounded-[40px] p-8 md:p-12 text-white overflow-hidden relative group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-500/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-8 tracking-tight">Contact Information</h2>
              <p className="text-gray-400 text-lg mb-12 leading-relaxed">
                Ready to take the next step? Connect with our experts and discover why KVR is the trusted name in premium construction.
              </p>

              <div className="space-y-8 mb-16">
                {contactMethods.map((method, idx) => (
                  <motion.a
                    key={idx}
                    href={method.href}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-start space-x-5 group/item"
                  >
                    <div className={`p-4 rounded-2xl ${method.color} bg-opacity-10 text-white group-hover/item:scale-110 transition-transform duration-300`}>
                      <method.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-accent-500 uppercase tracking-widest mb-1">{method.label}</p>
                      <p className="text-xl font-bold mb-0.5">{method.value}</p>
                      <p className="text-sm text-gray-500 font-medium">{method.subValue}</p>
                    </div>
                  </motion.a>
                ))}
              </div>

              <div className="pt-10 border-t border-white/10">
                <p className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6">Follow Our Progress</p>
                <div className="flex items-center space-x-4">
                  {[Facebook, XIcon, Instagram, Linkedin].map((Icon, i) => (
                    <motion.a
                      key={i}
                      href="#"
                      whileHover={{ scale: 1.2, backgroundColor: '#f59e0b' }}
                      className="p-3 bg-white/5 rounded-xl text-white transition-colors"
                    >
                      <Icon className="w-5 h-5" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-white rounded-[40px] shadow-2xl p-8 md:p-14 border border-gray-100 flex flex-col justify-center"
          >
            <div className="mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-brand-900 mb-4 tracking-tight">Project Inquiry</h2>
              <p className="text-gray-500 font-medium">Fill out the form below and our team will get back to you with a personalized consultation.</p>
            </div>

            {success ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex-1 flex flex-col items-center justify-center text-center py-12"
              >
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-8">
                  <CheckCircle className="w-12 h-12 text-green-600" />
                </div>
                <h3 className="text-3xl font-bold text-brand-900 mb-4 tracking-tight">Message Received!</h3>
                <p className="text-gray-500 text-lg max-w-sm mx-auto mb-10">Thank you for reaching out. We've received your inquiry and will contact you shortly.</p>
                <button
                  onClick={() => setSuccess(false)}
                  className="bg-brand-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-accent-600 transition-colors shadow-lg"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Your Name</label>
                    <input
                      required
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-accent-500 rounded-2xl outline-none transition-all duration-300 font-medium text-brand-900"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Phone Number</label>
                    <input
                      required
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 00000-00000"
                      className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-accent-500 rounded-2xl outline-none transition-all duration-300 font-medium text-brand-900"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Project Interest</label>
                  <select
                    name="project_type"
                    value={formData.project_type}
                    onChange={handleChange}
                    className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-accent-500 rounded-2xl outline-none transition-all duration-300 font-medium text-brand-900 appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2010%206%22%3E%3Cpath%20stroke%3D%22%236B7280%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%222%22%20d%3D%22m1%201%204%204%204-4%22%2F%3E%3C%2Fsvg%3E')] bg-[length:1.25rem_0.75rem] bg-[right_1.5rem_center] bg-no-repeat"
                  >
                    <option value="">Select Project Type</option>
                    <option value="Residential">Residential Construction</option>
                    <option value="Commercial">Commercial Development</option>
                    <option value="Industrial">Industrial Project</option>
                    <option value="Renovation">Renovation & Remodeling</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Message</label>
                  <textarea
                    required
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell us about your requirements..."
                    className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-accent-500 rounded-2xl outline-none transition-all duration-300 font-medium text-brand-900 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-brand-900 text-white py-5 rounded-2xl font-bold text-lg hover:bg-accent-600 transition-all duration-500 shadow-xl hover:shadow-glow flex items-center justify-center space-x-3 group active:scale-95 disabled:opacity-70"
                >
                  {loading ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Start Your Journey</span>
                      <ArrowRight className="w-6 h-6 group-hover:translate-x-1.5 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </Container>

      {/* Map Section */}
      <section id="map" className="pb-24">
        <Container>
          <div className="bg-gray-50 rounded-[40px] overflow-hidden p-4 md:p-8 border border-gray-100">
            <div className="h-[400px] md:h-[600px] rounded-[32px] overflow-hidden shadow-inner border border-gray-100 transition-all duration-1000">
              <iframe
                src="https://maps.google.com/maps?q=Asian+Sun+City,+Kondapur,+Hyderabad,+Telangana&t=m&z=15&output=embed&iwloc=near"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="KVR Constructions Headquarters"
                className="w-full h-full"
              />
            </div>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
              <div className="flex items-start space-x-4">
                <Clock className="w-6 h-6 text-accent-500 mt-1" />
                <div>
                  <h4 className="font-bold text-brand-900">Office Hours</h4>
                  <p className="text-gray-500 text-sm">Mon - Sat: 9:00 AM - 7:00 PM</p>
                  <p className="text-gray-500 text-sm font-bold">Sunday Closed</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Globe className="w-6 h-6 text-accent-500 mt-1" />
                <div>
                  <h4 className="font-bold text-brand-900">Digital Presence</h4>
                  <p className="text-gray-500 text-sm italic">kvrconstructions.com</p>
                  <p className="text-gray-500 text-sm">@kvrconstructions</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 text-accent-500 mt-1" />
                <div>
                  <h4 className="font-bold text-brand-900">Strategic Location</h4>
                  <p className="text-gray-500 text-sm">Hyderabad Financial Hub</p>
                  <p className="text-gray-500 text-sm">Kondapur Prime Sector</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Contact;
