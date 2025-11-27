import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Contact from "./pages/contact";
import Internship from "./pages/internship";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/con" element={<Contact />} />
        <Route path="/intern" element={<Internship />} />
      </Routes>
    </>
  );
}

export default App;