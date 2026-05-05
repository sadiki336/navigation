import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navigation from "./Navigatio";
import Home from "./Home";
import Login from "./Login";
import CreateAccountForm from "./Create_account_form";
import Contact from "./Contact";
import About from "./About";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Router>
        <Navigation />

        <div className="p-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/create-account" element={<CreateAccountForm />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;