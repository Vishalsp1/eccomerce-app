import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Checkout from "./pages/Checkout";
import Login from "./pages/login";
import Navbar from './components/Navbar';

function App() {
  return (
    <>
     <Router>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="*" element={<Navigate to="/home" />} />
      </Routes>
    </Router>
    </>
  );
}

export default App;
