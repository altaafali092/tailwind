import React from "react";
import Section2 from "./Section2";
import Section1 from "./Section1";

const Hero = () => {
  return (
    <div className="max-w-7xl mx-auto px-8 py-16 grid md:grid-cols-2 gap-12 items-center">
      <Section1 />
      <Section2 />
    </div>
  );
};

export default Hero;
