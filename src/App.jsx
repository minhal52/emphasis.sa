import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import SafetyQuality from "./pages/SafetyQuality";
import Clients from "./pages/Clients";
import Contact from "./pages/Contact"; // ✅ IMPORT CONTACT

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>

        {/* Home */}
        <Route index element={<Home />} />

        {/* About */}
        <Route path="about" element={<About />} />

        {/* Services */}
        <Route path="services" element={<Services />} />

        {/* Safety & Quality */}
        <Route path="safety-quality" element={<SafetyQuality />} />

        {/* Clients */}
        <Route path="clients" element={<Clients />} />

        {/* Contact */}
        <Route path="contact" element={<Contact />} /> {/* ✅ CONTACT LINKED */}

      </Route>
    </Routes>
  );
}

export default App;
