import Navbar from "./components/Navbar";
import "./App.css";
import Home from "./pages/Home";
import Bolygok from "./pages/Bolygok";
import { Routes, Route } from "react-router-dom";
function App() {

  return (
    <>
    <Navbar />
    
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/bolygok" element={<Bolygok />} />
</Routes>


      
    </>
  );

  
}

export default App;

