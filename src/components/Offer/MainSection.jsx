import { BookOpenCheck, FileText, Sprout } from "lucide-react";
import React from "react";
import Card from "./Card";

const MainSection = () => {
  return (
    <div className="max-w-7xl mx-auto px-8 py-20">
      <div className="text-center mb-16">
        <p className="text-teal-600 font-semibold font-mono leading-1.5 mb-2 tracking-wider uppercase text-sm">
          What We Do
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Our Offer
        </h2>
        <p className="text-gray-900 max-w-3xl mx-auto leading-loose text-lg">
          Our goal is to educate young professionals on the product management
          industry while also providing users a way to practice their skills.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <Card />
        <Card />
        <Card />
      </div>
    </div>
  );
};

export default MainSection;
