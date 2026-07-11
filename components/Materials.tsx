"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

import img1 from "@/public/Group 48095417.png";
import img2 from "@/public/Group 48095419.png";
import img3 from "@/public/Rectangle 1446 (1).png";

const Materials = () => {
  return (
    <section className="container mx-auto overflow-hidden px-6 py-20 md:py-32">
      <div className="grid grid-cols-1 items-center gap-16 md:grid-cols-2">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <p className="text-lg font-semibold uppercase tracking-[4px] text-orange-500">
            Materials
          </p>

          <h2 className="text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
            Very Serious
            <br />
            Materials for Making
            <br />
            Furniture
          </h2>

          <p className="max-w-xl text-lg leading-8 text-gray-600">
            Because Panto was very serious about designing furniture for our
            environment, using premium quality materials with luxurious design
            at an affordable price.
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

        {/* Right Images */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-3 gap-4"
        >
          {/* Left Images */}
          <div className="flex flex-col gap-5">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src={img1}
                alt="Material 1"
                className="rounded-2xl shadow-lg"
              />
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src={img2}
                alt="Material 2"
                className="rounded-2xl shadow-lg"
              />
            </motion.div>
          </div>

          {/* Right Image */}
          <div className="col-span-2 flex items-center">
            <motion.div
              whileHover={{
                scale: 1.03,
              }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src={img3}
                alt="Material 3"
                className="rounded-2xl shadow-xl"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Materials;