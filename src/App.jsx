import About from "./pages/About";
import Contacts from "./pages/Contacts";
import Home from "./pages/Home";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import MenuBar from './comp/MenuBar'

function App() {
  return (
    <div className="p-4 font-sans">
      <MenuBar />
      <div className="mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contacts" element={<Contacts />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
