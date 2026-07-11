"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";

import img1 from "@/public/unsplash_JaXs8Tk5Iww.png";
import img2 from "@/public/unsplash__HqHX3LBN18.png";
import img3 from "@/public/unsplash_h2_3dL9yLpU.png";

const Testimonials = () => {
  const cart = [
    {
      id: 1,
      img: img1,
      user: {
        img: "https://img.magnific.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg",
        name: "Apu Sikder",
      },
      review:
        "Terimakasih banyak, kini ruanganku menjadi lebih mewah dan terlihat mahal.",
    },
    {
      id: 2,
      img: img2,
      user: {
        img: "https://img.magnific.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg",
        name: "Rahim Hasan",
      },
      review:
        "Produk sangat bagus, kualitas furniture sangat premium dan nyaman.",
    },
    {
      id: 3,
      img: img3,
      user: {
        img: "https://img.magnific.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg",
        name: "Sadia Khan",
      },
      review:
        "Pelayanan terbaik, rumah saya terlihat lebih modern sekarang.",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto overflow-hidden px-6 py-24">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mb-16 text-center"
      >
        <p className="text-lg font-semibold uppercase tracking-[4px] text-orange-500">
          Testimonials
        </p>

        <h2 className="mt-3 text-4xl font-bold">
          Our Client Reviews
        </h2>
      </motion.div>

      {/* Cards */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {cart.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: index * 0.2,
            }}
            whileHover={{
              y: -12,
            }}
            className="relative h-125 overflow-hidden rounded-3xl shadow-xl"
          >
            {/* Background Image */}
            <motion.div
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.5 }}
              className="h-full w-full"
            >
              <Image
                src={item.img}
                alt={item.user.name}
                fill
                className="object-cover"
              />
            </motion.div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/20" />

            {/* Review Card */}
            <div className="absolute bottom-8 left-0 w-full px-5">
              <div className="relative rounded-2xl bg-white p-6 pt-12 text-center shadow-xl">
                {/* Avatar */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="absolute -top-10 left-1/2 flex h-20 w-20 -translate-x-1/2 items-center justify-center rounded-full bg-white shadow-lg"
                >
                  <img
                    src={item.user.img}
                    alt={item.user.name}
                    className="h-16 w-16 rounded-full object-cover"
                  />
                </motion.div>

                <h3 className="text-lg font-semibold">
                  {item.user.name}
                </h3>

                <p className="mt-4 text-gray-600 leading-7">
                  "{item.review}"
                </p>

                {/* Stars */}
                <div className="mt-5 flex justify-center gap-1 text-yellow-400 text-xl">
                  ★★★★★
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;