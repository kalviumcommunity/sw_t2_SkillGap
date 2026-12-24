import { BrowserRouter, Routes, Route } from "react-router-dom";


import Navbar from "./components/Navbar";
import Footer from "./components/Footer";


import LandingPage from "./pages/LandingPage";
import AnalyzePage from "./pages/AnalyzePage";
import AboutPage from "./pages/AboutPage";


import "./App.css";


function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />


        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/analyze" element={<AnalyzePage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>


        <Footer />
      </div>
    </BrowserRouter>
  );
}


export default App;