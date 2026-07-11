"use client";

import Image from "next/image";
import heroImg from "@/public/heroimg.png";
import { Search } from "lucide-react";
import { motion } from "motion/react";

const Hero = () => {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2 }}
        className="absolute inset-0"
      >
        <Image
          src={heroImg}
          alt="Hero Image"
          fill
          priority
          className="object-cover"
        />
      </motion.div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center -mt-32"
      >
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold uppercase leading-tight text-white md:text-6xl"
        >
          Make your interior more
          <br />
          minimalistic & modern
        </motion.h1>

        {/* Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-6 max-w-2xl text-lg text-gray-200 md:text-xl"
        >
          Turn your room with Panto into a lot more minimalist
          <br />
          and modern with ease and speed.
        </motion.p>

        {/* Search Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="relative mt-10 w-full max-w-sm rounded-full border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-md"
        >
          <input
            type="text"
            placeholder="Search furniture"
            className="w-full bg-transparent pr-10 text-white outline-none placeholder:text-white/70"
          />

          <motion.button
            whileHover={{
              scale: 1.1,
              rotate: 15,
            }}
            whileTap={{
              scale: 0.9,
            }}
            className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-orange-500"
          >
            <Search size={18} className="text-white" />
          </motion.button>
        </motion.div>

        {/* Scroll Down Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 1, 0.5, 1],
            y: [0, 10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="absolute bottom-10 text-sm tracking-widest text-white"
        >
          Scroll Down ↓
        </motion.p>
      </motion.div>
    </section>
  );
};

export default Hero;