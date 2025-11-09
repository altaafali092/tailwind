import React from "react";

const Section1 = () => {
  return (
    <div className="space-y-6 ">
      <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
        Your roadmap to product management
      </h1>
      <p className="text-gray-600 text-lg font-sans">
        Trekt is a product education platform. Trekt aims to empower individuals
        to become Product Managers.
      </p>
      <div className="relative flex items-center shadow-lg rounded-4xl">
        <input
          type="email"
          placeholder="Your email address"
          className="flex-1 px-4 py-4 pr-32 bg-white text-gray-500 rounded-full border border-white focus:outline-none focus:border-teal-500"
        />
        <button
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-teal-500 text-white px-7 py-2 rounded-full hover:bg-teal-600 transition shadow-lg font-medium"
        >
          Subscribe
        </button>
      </div>
    </div>
  );
};

export default Section1;
