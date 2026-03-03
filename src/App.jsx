import React from "react";
import "./App.css"
import Navbar from "./Components/Navbar"
import Hero from "./Components/Hero"
import Speed from "./Components/Speed";
import Agents from "./Components/Agents";
import Features from "./Components/Features";
import UseCases from "./Components/Usecases";
import FinalCTA from "./Components/Finalcta";
import Triggers from "./Components/Triggers"


function App() {
  return (
   <div className="min-h-screen bg-white">
    <Navbar/>
      <Hero />
      {/* <Triggers/> */}
        <Speed />
        <Agents />
        <Features />
        {/* <UseCases /> */}
        <FinalCTA />
    </div>
  );
}

export default App;