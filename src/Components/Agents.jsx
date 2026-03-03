import React from "react";
import { motion } from "framer-motion";
import "./Agents.css"

const cards = [
  {
    title: "Event Monitoring",
    body: "Continuously tracks system activity.",
    label: "Events",
  },
  {
    title: "Smart Triggers",
    body: "Launch workflows automatically.",
    label: "Triggers",
  },
  {
    title: "Anomaly Detection",
    body: "Detect and resolve issues instantly.",
    label: "Anomalies",
  },
];

const containerVariants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const listVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const Agents = () => {
  return (
    <section id="agents" className="section alt modern-section">
      <div className="container agents-layout">
        {/* Illustration / visual side */}
        <motion.div
          className="agents-visual"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* <div className="agents-orbit">
            <motion.div
              className="agents-orbit-core"
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            >
              AI Agents
            </motion.div>

            <motion.div
              className="agents-orbit-node agents-orbit-node-top"
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              Events
            </motion.div>

            <motion.div
              className="agents-orbit-node agents-orbit-node-right"
              animate={{ x: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 4.4, ease: "easeInOut" }}
            >
              Triggers
            </motion.div>

            <motion.div
              className="agents-orbit-node agents-orbit-node-bottom"
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 4.2, ease: "easeInOut" }}
            >
              Alerts
            </motion.div>
          </div> */}

          {/* <p className="agents-visual-caption">
            Autonomous agents continuously monitor your systems, react to events,
            and optimize workflows in real time.
          </p> */}
        </motion.div>

        {/* Text + demo + cards */}
        <motion.div
          className="agents-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          <h1>Your Systems. Now Autonomous.</h1>

          <p className="section-sub">
            AI agents that monitor, trigger, and optimize automatically.
          </p>

          <motion.div
            className="ai-demo ai-demo-elevated"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="ai-demo-header">
              <span className="ai-demo-pill">Natural language to automation</span>
              <span className="ai-demo-status">
                <span className="ai-dot" />
                Live agents online
              </span>
            </div>

            <div className="ai-demo-body">
              <p className="ai-command">
                “Start an integration using AWS.”
              </p>
              <p className="ai-response">
                Integration initiated. Connector configured. Workflow deployed.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="modern-grid agents-grid"
            variants={listVariants}
          >
            {cards.map((card) => (
              <motion.div
                key={card.title}
                className="modern-card agents-card"
                variants={cardVariants}
              >
                <div className="agents-card-icon">
                  <span className="agents-card-chip">{card.label}</span>
                </div>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Agents;