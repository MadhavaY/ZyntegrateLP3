import React from "react";
import { motion } from "framer-motion";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero modern-hero">

      {/* Centered content */}
      <div className="hero-center">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Enterprise Integration Platform
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Connect Everything.
          <br />
          Automate Anything.
          <br />
          <span className="headline-emphasis">
            Powered by Intelligent Agents.
          </span>
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Zyntegrate unifies fragmented systems and automates complex workflows
          from legacy databases to cloud platforms and APIs all in one intelligent layer.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <button className="btn btn-primary">Start Free Trial</button>
          <button className="btn btn-outline">Book a Demo</button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;