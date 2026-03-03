import React from "react";
import { motion } from "framer-motion";
import Trigger from "./Triggers";
import "./Speed.css";

const Speed = () => {
  const cards = [
    {
      title: "Real-Time Synchronization",
      text: "Data moves instantly across legacy systems, SaaS platforms, cloud environments, and APIs no delays, no silos."
    },
    {
      title: "Low-Latency Execution",
      text: "Workflows execute in milliseconds, ensuring your operations respond as fast as your business demands."
    },
    {
      title: "Rapid Deployment",
      text: "Launch enterprise-grade integrations in days, not months — without heavy development cycles."
    },
    {
      title: "High-Throughput Architecture",
      text: "Built to handle enterprise-scale workloads with reliability, resilience, and performance."
    }
  ];

  return (
    <section id="speed" className="section modern-section">
      <div className="container">

        {/* Heading + Intro Text (Limited Width) */}
        <div className="center-text">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Built for the Speed of Modern Business
          </motion.h1>

          <motion.p
            className="section-sub"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Today’s enterprises can’t afford slow integrations, disconnected systems,
            or manual processes. Zyntegrate eliminates friction by delivering
            real-time automation across your entire ecosystem.
          </motion.p>
        </div>

        {/* Full Width Feature Block */}
        <div className="speed-black-container">
          <Trigger />

          <div className="modern-grid">
            {cards.map((card, index) => (
              <motion.div
                key={index}
                className="modern-card"
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* AI Story Section (Limited Width Again) */}
        {/* <div className="center-text">
          <motion.div
            className="speed-ai-story"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <h3>From Command to Integration — Instantly</h3>

            <p>
              With Zyntegrate’s intelligent AI agents, automation starts with a single sentence.
              Simply type:
            </p>

            <div className="ai-demo">
              <p className="ai-command">“Start an integration using AWS.”</p>
              <p className="ai-response">
                Connector configured. Workflow deployed. Monitoring enabled.
              </p>
            </div>

            <p>
              Our AI-powered assistant understands intent, configures connectors,
              maps data fields, and deploys workflows automatically — transforming
              integration from a technical task into a conversational experience.
            </p>
          </motion.div>
        </div> */}

      </div>
    </section>
  );
};

export default Speed;