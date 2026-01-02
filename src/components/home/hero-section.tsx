
"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useEffect, useState, useMemo } from "react";
import { getPlaceholderImage } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const headlines = [
  "Design Your Drive.",
  "Curate Your Comfort.",
  "Luxury in Motion & Stillness.",
];

export function HeroSection() {
  const [index, setIndex] = useState(0);

  const heroImages = useMemo(() => [
    getPlaceholderImage("hero-furniture"),
    getPlaceholderImage("hero-car"),
  ], []);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % headlines.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[80vh] min-h-[600px] max-h-[1080px] overflow-hidden">
      {/* Background Image Carousel */}
      <AnimatePresence>
        <motion.div
          key={index % heroImages.length}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        >
          <Image
            src={heroImages[index % heroImages.length].imageUrl}
            alt={heroImages[index % heroImages.length].description}
            data-ai-hint={heroImages[index % heroImages.length].imageHint}
            fill
            className="object-cover"
            priority={index < 2}
          />
        </motion.div>
      </AnimatePresence>


      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white p-4">
        <div className="relative h-24 overflow-hidden">
            <AnimatePresence mode="wait">
                <motion.h1
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -50 }}
                    transition={{ duration: 0.7, ease: [0.43, 0.13, 0.23, 0.96] }}
                    className="font-headline text-5xl font-bold tracking-tighter md:text-7xl lg:text-8xl"
                >
                    {headlines[index]}
                </motion.h1>
            </AnimatePresence>
        </div>

        <motion.p 
          className="mt-4 max-w-2xl text-lg text-neutral-200 md:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
        >
          Discover a curated collection of premium cars and bespoke furniture that define your lifestyle.
        </motion.p>

        <motion.div 
          className="mt-8 flex flex-col sm:flex-row gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
        >
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg py-7 px-8 transform transition-transform hover:scale-105 focus-visible:ring-offset-0">
            <Link href="/furniture">
              Shop Furniture <ArrowRight className="ml-2" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary" className="text-lg py-7 px-8 transform transition-transform hover:scale-105">
            <Link href="/cars">
              Explore Cars <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
