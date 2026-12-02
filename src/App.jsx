import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { RegionProvider } from "./context/RegionContext";
import Navbar from "./components/layout/Navbar";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Collections from "./pages/Collections";
import About from "./pages/About";
import Contact from "./pages/Contact";
import "./index.css";

export default function App() {
  return (
    <RegionProvider>
      <Router>
        <div className="min-h-dvh flex flex-col bg-[#FAF8F5] text-[#1A1715] antialiased overflow-x-clip">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/collections" element={<Collections />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
        </div>
      </Router>
    </RegionProvider>
  );
}