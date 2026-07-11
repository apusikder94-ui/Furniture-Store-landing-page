"use client";

import React from "react";
import Image from "next/image";
import experiencesImg from "@/public/Experiences.png";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const Experiences = () => {
  return (
    <section
      id="about"
      className="container mx-auto overflow-hidden px-6 py-20 md:py-32"
    >
      <div className="grid items-center gap-16 md:grid-cols-2">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto h-[380px] w-full max-w-[620px]"
        >
          {/* Background Shape 1 */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="absolute -top-8 left-0 h-56 w-72 rounded-3xl bg-orange-400/10 md:h-96 md:w-[450px]"
          />

          {/* Background Shape 2 */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="absolute -right-8 top-20 h-44 w-44 rounded-3xl bg-orange-400/10 md:h-72 md:w-72"
          />

          <Image
            src={experiencesImg}
            alt="Experience"
            fill
            className="relative z-20 rounded-3xl object-cover"
          />
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-7"
        >
          <p className="font-semibold uppercase tracking-[5px] text-orange-500">
            Experiences
          </p>

          <h2 className="text-4xl font-bold leading-tight md:text-5xl">
            We Provide You
            <br />
            The Best Experience
          </h2>

          <p className="max-w-xl text-lg leading-8 text-gray-600">
            You don’t have to worry about the result because all of these
            interiors are made by professionals with elegant and luxurious
            styles using premium-quality materials.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center gap-3 font-medium text-orange-500"
          >
            More Info

            <motion.div
              animate={{ x: [0, 6, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
              }}
            >
              <ArrowRight size={18} />
            </motion.div>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Experiences;