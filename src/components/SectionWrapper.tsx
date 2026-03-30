import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { slideUp } from '../lib/animations';
import Container from './Container';

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  id?: string;
  bgWhite?: boolean;
}

export default function SectionWrapper({ 
  children, 
  className = '', 
  containerClassName = '',
  id,
  bgWhite = true
}: SectionWrapperProps) {
  return (
    <section 
      id={id} 
      className={`py-12 md:py-16 lg:py-20 ${bgWhite ? 'bg-white' : 'bg-gray-50'} ${className}`}
    >
      <Container className={containerClassName}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={slideUp}
        >
          {children}
        </motion.div>
      </Container>
    </section>
  );
}
