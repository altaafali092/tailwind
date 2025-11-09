import React from "react";
import Header from "./components/header/header";
import Hero from "./components/heroSection/Hero";
import MainSection from "./components/Offer/MainSection";

const App = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-emerald-50 via-green-50 to-blue-100">
      <Header />
      <Hero />
      <MainSection />
    </div>
  );
};

export default App;
