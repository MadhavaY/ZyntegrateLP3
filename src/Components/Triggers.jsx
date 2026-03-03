import React from "react";
import {
  Zap,
  Cloud,
  Activity,
  Layers3,
  Rocket,
  Briefcase,
  ShieldCheck,
} from "lucide-react";
import "./Triggers.css";

const triggers = [
  { name: "Http Trigger", icon: <Zap size={28} /> },
  { name: "Webhook Trigger", icon: <Cloud size={28} /> },
  { name: "Hubspot Trigger", icon: <Activity size={28} /> },
  { name: "Salesforce Platform Event", icon: <Layers3 size={28} /> },
  { name: "AWS SNS Trigger", icon: <Rocket size={28} /> },
  { name: "AWS SQS Trigger", icon: <Briefcase size={28} /> },
  { name: "Azure Service Bus Trigger", icon: <ShieldCheck size={28} /> },
  { name: "Websocket Trigger", icon: <Zap size={28} /> },
  { name: "Timer Trigger", icon: <Rocket size={28} /> },
];

export default function Triggers() {
  return (
    <div className="trigger-wrapper">
      <div className="trigger-track">
        {[...triggers, ...triggers].map((item, index) => (
          <div className="trigger-item" key={index}>
            <div className="icon">{item.icon}</div>
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}