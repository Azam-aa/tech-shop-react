import React from "react";
import HeroCarousel from "../components/ui/HeroCarousel";
import FeaturedProducts from "../components/sections/FeaturedProducts";
import TopProducts from "../components/sections/TopProducts";
import Advantages from "../components/ui/Advantages";

export default function Home() {
  return (
    <div>
      <HeroCarousel />
      <FeaturedProducts />
      <TopProducts />
      <Advantages />
    </div>
  );
}
