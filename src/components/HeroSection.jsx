import React from "react";
import "./HeroSection.css";

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="overlay">
        <h1>
          PINKMOON Technologies, Where strategic insight meets pioneering
          software solutions and product excellence.
        </h1>
        <p>Transforming IDEAs into opportunities.</p>
        <button className="btn">Get in Touch</button>
      </div>
    </section>
  );
};

export default HeroSection;
