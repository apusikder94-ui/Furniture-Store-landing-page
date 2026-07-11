"use client";

import React from "react";
import { motion } from "motion/react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const BestSellingProduct = () => {
  const chair = [
    {
      id: 1,
      name: "Modern Wooden Chair",
      price: 120,
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500",
    },
    {
      id: 2,
      name: "Luxury Office Chair",
      price: 180,
      image:
        "https://images.unsplash.com/photo-1519947486511-46149fa0a254?w=500",
    },
    {
      id: 3,
      name: "Classic Chair",
      price: 160,
      image:
        "https://images.unsplash.com/photo-1519947486511-46149fa0a254?w=500",
    },
    {
      id: 4,
      name: "Minimal Chair",
      price: 95,
      image:
        "https://images.unsplash.com/photo-1549187774-b4e9b0445b41?w=500",
    },
  ];

  const beds = [
    {
      id: 5,
      name: "Modern Bed",
      price: 450,
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500",
    },
    {
      id: 6,
      name: "Luxury Bed",
      price: 700,
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500",
    },
    {
      id: 7,
      name: "Wooden Bed",
      price: 550,
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500",
    },
    {
      id: 8,
      name: "King Size Bed",
      price: 820,
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500",
    },
  ];

  const sofa = [
    {
      id: 9,
      name: "Leather Sofa",
      price: 650,
      image:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500",
    },
    {
      id: 10,
      name: "Modern Sofa",
      price: 590,
      image:
        "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=500",
    },
    {
      id: 11,
      name: "Family Sofa",
      price: 720,
      image:
        "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=500",
    },
    {
      id: 12,
      name: "Luxury Sofa",
      price: 890,
      image:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500",
    },
  ];

  const lamp = [
    {
      id: 13,
      name: "Table Lamp",
      price: 60,
      image:
        "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500",
    },
    {
      id: 14,
      name: "Floor Lamp",
      price: 95,
      image:
        "https://images.unsplash.com/photo-1517991104123-1d56a6e81ed9?w=500",
    },
    {
      id: 15,
      name: "Modern Lamp",
      price: 75,
      image:
        "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500",
    },
    {
      id: 16,
      name: "Luxury Lamp",
      price: 120,
      image:
        "https://images.unsplash.com/photo-1517991104123-1d56a6e81ed9?w=500",
    },
  ];

  const renderProducts = (products: typeof chair) => (
    <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
      {products.map((product, index) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: index * 0.15,
          }}
          whileHover={{
            y: -10,
          }}
          className="overflow-hidden rounded-2xl bg-white shadow-lg"
        >
          <div className="overflow-hidden">
            <motion.img
              src={product.image}
              alt={product.name}
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.4 }}
              className="h-72 w-full object-cover"
            />
          </div>

          <div className="p-5">
            <h3 className="text-xl font-semibold">
              {product.name}
            </h3>

            <p className="mt-2 text-2xl font-bold text-orange-500">
              ${product.price}
            </p>

            <motion.button
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="mt-5 w-full rounded-xl bg-orange-500 py-3 text-white font-medium transition hover:bg-orange-600"
            >
              Add to Cart
            </motion.button>
          </div>
        </motion.div>
      ))}
    </div>
  );

  return (
    <section
      id="shop"
      className="bg-orange-100 py-20 overflow-hidden"
    >
      <div className="container mx-auto px-6">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center text-4xl font-bold"
        >
          Best Selling Products
        </motion.h2>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Tabs defaultValue="chair">
            <TabsList className="mx-auto flex w-fit rounded-full bg-white p-2">
              <TabsTrigger value="chair">Chair</TabsTrigger>
              <TabsTrigger value="beds">Beds</TabsTrigger>
              <TabsTrigger value="sofa">Sofa</TabsTrigger>
              <TabsTrigger value="lamp">Lamp</TabsTrigger>
            </TabsList>

            <TabsContent value="chair">
              {renderProducts(chair)}
            </TabsContent>

            <TabsContent value="beds">
              {renderProducts(beds)}
            </TabsContent>

            <TabsContent value="sofa">
              {renderProducts(sofa)}
            </TabsContent>

            <TabsContent value="lamp">
              {renderProducts(lamp)}
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
};

export default BestSellingProduct;