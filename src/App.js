import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import CC from "./components/CC";
import LHTC from "./components/LHTC";
import FloorPlan2D from "./FloorPlan2D";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<h1>Welcome</h1>} />
        <Route path="/cc" element={<CC />} />
        <Route path="/lhtc" element={<LHTC />} />
        <Route path = "/2d" element={<FloorPlan2D/>}/>
      </Routes>
    </Router>
  );
}

export default App;