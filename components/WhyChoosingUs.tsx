"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    id: 1,
    title: "Luxury Facilities",
    description:
      "The advantage of hiring a workspace with us is that gives you comfortable service and all-around facilities.",
  },
  {
    id: 2,
    title: "Affordable Price",
    description:
      "You can get a workspace of the highest quality at an affordable price and still enjoy the facilities that are only here.",
  },
  {
    id: 3,
    title: "Many Choices",
    description:
      "We provide many unique workspace choices so that you can choose the workspace to your liking.",
  },
];

const WhyChoosingUs = () => {
  return (
    <section
      id="furniture"
      className="container mx-auto px-6 py-20 overflow-hidden"
    >
      <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex items-center"
        >
          <h2 className="text-4xl font-bold leading-tight">
            Why <br />
            Choosing Us
          </h2>
        </motion.div>

        {/* Cards */}
        {features.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: index * 0.2,
            }}
            whileHover={{
              y: -10,
            }}
            className="rounded-2xl bg-white p-6 shadow-lg transition-shadow hover:shadow-2xl"
          >
            <h3 className="text-2xl font-semibold">{item.title}</h3>

            <p className="mt-4 leading-7 text-gray-500">
              {item.description}
            </p>

            <button className="group mt-6 flex items-center gap-2 text-orange-500 font-medium">
              More Info

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-2"
              />
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default WhyChoosingUs;