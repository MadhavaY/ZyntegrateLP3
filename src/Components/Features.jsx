import React from "react";
import { Layers, Plug, Bot, Bell, GitBranch } from "lucide-react";
import "./Features.css";

const features = [
  {
    title: "Low-Code Designer",
    desc: "Build complex workflows visually with drag-and-drop simplicity.",
    icon: <Layers size={28} />
  },
  {
    title: "Prebuilt Connectors",
    desc: "Connect SaaS, APIs, databases, and legacy systems instantly.",
    icon: <Plug size={28} />
  },
  {
    title: "AI Mapping & Transformation",
    desc: "Automatically map and transform data across systems using AI.",
    icon: <Bot size={28} />
  },
  {
    title: "Monitoring & Alerts",
    desc: "Track workflows in real time with intelligent notifications.",
    icon: <Bell size={28} />
  },
  {
    title: "Versioning & Reusability",
    desc: "Deploy faster with reusable templates and version control.",
    icon: <GitBranch size={28} />
  }
];

const Features = () => {
  return (
    <section id="features" className="features-section">
      <div className="features-container">

        <h2 className="features-heading">
          Powerful Integration. Simplified.
        </h2>

        <p className="features-sub">
          Everything you need to design, automate, and scale enterprise workflows.
        </p>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;