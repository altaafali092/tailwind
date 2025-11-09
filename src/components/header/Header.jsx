import { useState } from "react";
import React from "react";
import Logo from "./Logo";
const Header = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = () => {
    if (email) {
      alert(`Thanks for subscribing with: ${email}`);
      setEmail("");
    }
  };
  return (
    <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
    <Logo/>
      <div className="hidden md:flex gap-8 text-gray-600 text-lg font-mono font-medium items-center">
        <a href="#home" className="hover:text-teal-600 transition">
          Home
        </a>
        <a href="#about" className="hover:text-teal-600 transition">
          About
        </a>
        <a href="#blog" className="hover:text-teal-600 transition">
          Blog
        </a>
        <a href="#contact" className="hover:text-teal-600 transition">
          Contact
        </a>
        <button className="bg-teal-500 text-white px-6 py-2 rounded-full hover:bg-teal-600 transition shadow-lg">
          Get Started
        </button>
      </div>
    </nav>
  );
};
export default Header;
