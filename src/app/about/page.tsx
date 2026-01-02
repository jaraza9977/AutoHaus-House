
'use client';
import { motion } from 'framer-motion';
import { Building, Users, Globe } from 'lucide-react';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 100 },
  },
};

const AboutPage = () => {
    const aboutImage = getPlaceholderImage('cat-living');
    const teamMember1 = getPlaceholderImage('avatar1');
    const teamMember2 = getPlaceholderImage('avatar2');

  return (
    <motion.div
      className="bg-background text-foreground"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Hero Section */}
      <motion.section
        className="relative py-32 sm:py-48 text-center bg-secondary"
        variants={itemVariants}
      >
        <div className="absolute inset-0">
            <Image 
                src={aboutImage.imageUrl} 
                alt="Modern living room"
                data-ai-hint="modern livingroom" 
                fill
                className="object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        </div>
        <div className="container relative">
          <motion.h1
            className="text-4xl font-bold tracking-tight font-headline sm:text-6xl"
            variants={itemVariants}
          >
            About AutoHaus & Home
          </motion.h1>
          <motion.p
            className="mt-6 text-lg max-w-3xl mx-auto text-muted-foreground"
            variants={itemVariants}
          >
            We are passionate about curating a collection of premium cars and bespoke
            furniture that define your lifestyle and elevate your everyday.
          </motion.p>
        </div>
      </motion.section>

      {/* Mission Section */}
      <motion.section
        className="py-16 sm:py-24"
        variants={containerVariants}
      >
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-12 items-center">
            <motion.div className="lg:col-span-1" variants={itemVariants}>
              <h2 className="text-3xl font-bold font-headline">Our Mission</h2>
              <p className="mt-4 text-muted-foreground">
                To seamlessly blend the worlds of automotive excellence and interior
                design, providing a unique marketplace for discerning individuals who
                appreciate quality, craftsmanship, and timeless style.
              </p>
            </motion.div>
            <motion.div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-8" variants={containerVariants}>
              <motion.div className="text-center p-6" variants={itemVariants}>
                <Building className="mx-auto h-12 w-12 text-accent" />
                <h3 className="mt-4 text-lg font-semibold">Curated Quality</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Every item is handpicked for its superior design and durability.
                </p>
              </motion.div>
              <motion.div className="text-center p-6" variants={itemVariants}>
                <Users className="mx-auto h-12 w-12 text-accent" />
                <h3 className="mt-4 text-lg font-semibold">Customer-Centric</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Your satisfaction is our driving force. We provide exceptional service.
                </p>
              </motion.div>
              <motion.div className="text-center p-6" variants={itemVariants}>
                <Globe className="mx-auto h-12 w-12 text-accent" />
                <h3 className="mt-4 text-lg font-semibold">Timeless Style</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  We believe in products that are not just trendy, but timeless.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
};

export default AboutPage;
