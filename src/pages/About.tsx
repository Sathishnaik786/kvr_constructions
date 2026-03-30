import { motion } from 'framer-motion';
import { Target, Eye, Award, Users, CheckCircle2 } from 'lucide-react';
import SectionWrapper from '../components/SectionWrapper';
import PageHero from '../components/hero/PageHero';

const About = () => {
  const timeline = [
    { year: '2008', event: 'Company Founded', description: 'KVR Constructions begins its journey with a small, dedicated team.' },
    { year: '2012', event: '100 Projects Milestone', description: 'Celebrating our 100th successful residential project.' },
    { year: '2016', event: 'Regional Expansion', description: 'Expanding operations and opening offices in three new regions.' },
    { year: '2020', event: 'Industry Recognition', description: 'Received the Excellence in Commercial Construction Award.' },
    { year: '2024', event: 'Sustainability Focus', description: 'Launched comprehensive eco-friendly construction initiatives.' },
  ];

  const values = [
    {
      icon: Award,
      title: 'Quality Excellence',
      description: 'We never compromise on quality, ensuring every project meets the highest industry standards.',
    },
    {
      icon: Users,
      title: 'Client-Centric',
      description: 'Your satisfaction is our ultimate priority. We listen, understand, and consistently deliver beyond expectations.',
    },
    {
      icon: CheckCircle2,
      title: 'Integrity & Trust',
      description: 'Honest communication, transparent pricing, and ethical business practices guide everything we do.',
    },
    {
      icon: Target,
      title: 'Innovation',
      description: 'We embrace the latest construction technologies and methodologies for superior, lasting results.',
    },
  ];

  return (
    <div className="min-h-screen">
      <PageHero
        title="Our Story"
        subtitle="Building exceptional structures and forging lasting relationships since 2005."
        backgroundImage="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg"
      />

      {/* STORY SECTION */}
      <SectionWrapper bgWhite={true}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-2 bg-brand-50 px-4 py-2 rounded-full mb-6 border border-brand-100">
              <span className="text-xs sm:text-sm font-bold text-brand-900 tracking-wide uppercase">Who We Are</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-900 mb-6 md:mb-8 tracking-tight">A Legacy of <br/> <span className="text-accent-600">Building Excellence</span></h2>
            <div className="space-y-4 sm:space-y-6 text-gray-600 leading-relaxed text-base sm:text-lg">
              <p>
                Founded in 2008, KVR Constructions has grown from a small team with a big vision
                into one of the region's most trusted construction companies. Our journey has been
                built on a foundation of quality craftsmanship, innovative solutions, and unwavering
                commitment to our clients.
              </p>
              <p>
                Over the years, we've completed hundreds of residential, commercial, and industrial
                projects, each one a testament to our dedication to excellence. From custom luxury homes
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
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[400px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl mt-8 lg:mt-0"
          >
            <div className="absolute inset-0 bg-brand-900/10 z-10" />
            <img
              src="https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg"
              alt="Construction site"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </SectionWrapper>

      {/* MISSION & VISION */}
      <SectionWrapper bgWhite={false}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white p-12 rounded-3xl shadow-soft border border-black/5 hover:shadow-2xl transition-shadow duration-300 group"
          >
            <div className="flex items-center space-x-5 mb-8">
              <div className="bg-accent-500/10 p-5 rounded-2xl group-hover:bg-accent-500 transition-colors duration-300">
                <Target className="h-10 w-10 text-accent-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h2 className="text-4xl font-extrabold text-brand-900">Our Mission</h2>
            </div>
            <p className="text-gray-600 leading-relaxed text-lg group-hover:text-brand-800 transition-colors">
              To deliver exceptional construction services that exceed client expectations through
              innovation, integrity, and unwavering commitment to quality. We strive to build not
              just structures, but lasting relationships and communities that stand the test of time.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-12 rounded-3xl shadow-soft border border-black/5 hover:shadow-2xl transition-shadow duration-300 group"
          >
            <div className="flex items-center space-x-5 mb-8">
              <div className="bg-accent-500/10 p-5 rounded-2xl group-hover:bg-accent-500 transition-colors duration-300">
                <Eye className="h-10 w-10 text-accent-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h2 className="text-4xl font-extrabold text-brand-900">Our Vision</h2>
            </div>
            <p className="text-gray-600 leading-relaxed text-lg group-hover:text-brand-800 transition-colors">
              To be the leading construction company recognized for transforming visions into reality
              through sustainable practices, cutting-edge technology, and a team of dedicated
              professionals who are passionate about building a better tomorrow.
            </p>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* VALUES SECTION */}
      <SectionWrapper bgWhite={true}>
        <div className="text-center mb-12 md:mb-20 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-900 mb-4 md:mb-6 tracking-tight">Core Values</h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            The fundamental principles that guide our decisions, actions, and interactions every single day.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="text-center group"
            >
              <div className="inline-flex p-6 bg-accent-500/10 rounded-full mb-8 group-hover:bg-accent-500 transition-colors duration-300 group-hover:scale-110">
                <value.icon className="h-10 w-10 text-accent-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-2xl font-bold text-brand-900 mb-4">{value.title}</h3>
              <p className="text-gray-600 leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* TIMELINE SECTION */}
      <SectionWrapper bgWhite={false}>
        <div className="text-center mb-12 md:mb-20 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-900 mb-4 md:mb-6 tracking-tight">Our Journey</h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Key milestones that have shaped our growth and success over the years.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Main vertical line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-accent-500/20 via-accent-500 to-accent-500/20 hidden lg:block rounded-full" />

          <div className="space-y-16">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className={`flex flex-col lg:flex-row items-center justify-between ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                  <div className="bg-white p-8 rounded-2xl shadow-soft border border-black/5 hover:shadow-xl transition-shadow duration-300">
                    <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-accent-500 to-accent-600 mb-3">{item.year}</div>
                    <h3 className="text-2xl font-bold text-brand-900 mb-3">{item.event}</h3>
                    <p className="text-gray-600 text-lg">{item.description}</p>
                  </div>
                </div>

                <div className="relative flex items-center justify-center w-full lg:w-2/12 py-6 lg:py-0 z-10">
                  <div className="w-8 h-8 bg-accent-500 rounded-full border-4 border-white shadow-glow" />
                </div>

                <div className="w-full lg:w-5/12 hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default About;
