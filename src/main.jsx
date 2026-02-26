import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";

//Pages 
import Home from './pages/home.jsx'

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  </BrowserRouter>,
);