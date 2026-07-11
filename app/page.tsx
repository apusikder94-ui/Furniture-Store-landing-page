import BestSellingProduct from "@/components/BestSellingProduct";
import Experiences from "@/components/Experiences";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Materials from "@/components/Materials";
import Navbar from "@/components/Navbar";
import Testimonials from "@/components/Testimonials";
import WhyChoosingUs from "@/components/WhyChoosingUs";
import React from "react";

const page = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <WhyChoosingUs />
      <BestSellingProduct />
      <Experiences />
      <Materials />
      <Testimonials />
      <Footer/>
    </div>
  );
};

export default page;
