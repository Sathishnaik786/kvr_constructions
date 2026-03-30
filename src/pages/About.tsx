import { motion } from 'framer-motion';
import { Target, Eye, Award, Users, CheckCircle2 } from 'lucide-react';

const About = () => {
  const timeline = [
    { year: '2008', event: 'Company Founded', description: 'KVR Constructions begins its journey' },
    { year: '2012', event: '100 Projects Milestone', description: 'Completed our 100th successful project' },
    { year: '2016', event: 'Regional Expansion', description: 'Expanded operations to three new regions' },
    { year: '2020', event: 'Industry Recognition', description: 'Received Excellence in Construction Award' },
    { year: '2024', event: 'Sustainability Focus', description: 'Launched eco-friendly construction initiatives' },
  ];

  const values = [
    {
      icon: Award,
      title: 'Quality Excellence',
      description: 'We never compromise on quality, ensuring every project meets the highest standards.',
    },
    {
      icon: Users,
      title: 'Client-Centric',
      description: 'Your satisfaction is our priority. We listen, understand, and deliver beyond expectations.',
    },
    {
      icon: CheckCircle2,
      title: 'Integrity',
      description: 'Honest communication, transparent pricing, and ethical business practices guide everything we do.',
    },
    {
      icon: Target,
      title: 'Innovation',
      description: 'We embrace the latest construction technologies and methodologies for superior results.',
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative py-20 bg-[#0B1F3A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">About Us</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Building exceptional structures and lasting relationships since 2008
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-[#0B1F3A] mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed text-lg">
                <p>
                  Founded in 2008, KVR Constructions has grown from a small team with a big vision
                  into one of the region's most trusted construction companies. Our journey has been
                  built on a foundation of quality craftsmanship, innovative solutions, and unwavering
                  commitment to our clients.
                </p>
                <p>
                  Over the years, we've completed hundreds of residential, commercial, and industrial
                  projects, each one a testament to our dedication to excellence. From custom homes
                  to large-scale commercial developments, we bring the same level of professionalism
                  and attention to detail to every project.
                </p>
                <p>
                  Today, we're proud to be at the forefront of sustainable construction practices,
                  incorporating eco-friendly materials and energy-efficient designs without
                  compromising on quality or aesthetics.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg"
                alt="Construction site"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-lg shadow-lg"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-[#F59E0B] p-4 rounded-lg">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-[#0B1F3A]">Our Mission</h2>
              </div>
              <p className="text-gray-600 leading-relaxed text-lg">
                To deliver exceptional construction services that exceed client expectations through
                innovation, integrity, and unwavering commitment to quality. We strive to build not
                just structures, but lasting relationships and communities that stand the test of time.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-10 rounded-lg shadow-lg"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-[#F59E0B] p-4 rounded-lg">
                  <Eye className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-[#0B1F3A]">Our Vision</h2>
              </div>
              <p className="text-gray-600 leading-relaxed text-lg">
                To be the leading construction company recognized for transforming visions into reality
                through sustainable practices, cutting-edge technology, and a team of dedicated
                professionals who are passionate about building a better tomorrow.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#0B1F3A] mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex p-6 bg-[#F59E0B] bg-opacity-10 rounded-full mb-6">
                  <value.icon className="h-12 w-12 text-[#F59E0B]" />
                </div>
                <h3 className="text-xl font-bold text-[#0B1F3A] mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#0B1F3A] mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Key milestones in our growth and success
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-[#F59E0B] hidden lg:block" />

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={`flex flex-col lg:flex-row items-center ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                    <div className="bg-white p-6 rounded-lg shadow-lg">
                      <div className="text-3xl font-bold text-[#F59E0B] mb-2">{item.year}</div>
                      <h3 className="text-xl font-bold text-[#0B1F3A] mb-2">{item.event}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>

                  <div className="relative flex items-center justify-center w-full lg:w-2/12 py-4 lg:py-0">
                    <div className="w-6 h-6 bg-[#F59E0B] rounded-full border-4 border-white shadow-lg" />
                  </div>

                  <div className="w-full lg:w-5/12" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
