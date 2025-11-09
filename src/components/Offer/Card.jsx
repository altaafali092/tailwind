import { BookOpenCheck } from "lucide-react";
import React from "react";

const Card = () => {
  return (
    <div className=" rounded-2xl p-8  hover:shadow-xl transition text-center group">
      <div className="bg-teal-100 w-20 h-20 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:bg-teal-200 transition">
        <BookOpenCheck className="w-10 h-10 text-teal-600" />
      </div>
      <h3 className="text-2xl font-bold text-gray-900 mb-4">Learn</h3>
      <p className="text-gray-600">
        Learn the ins and outs of product management through comprehensive
        courses and resources.
      </p>
    </div>
  );
};

export default Card;
