import React from "react";
import ContactForm from "./components/ContactForm";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

function App() {
  return (
    <div className="main-container">
      <div className="header">
        <h1 className="company-name">EZ LABS</h1>
        <p className="tagline">Innovating Smarter Digital Solutions</p>
      </div>

      <ContactForm />

      {/* Toast Container */}
      <ToastContainer
        position="top-center"
        autoClose={2500}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        theme="colored"
      />

      <footer className="footer">
        <p>© {new Date().getFullYear()} EZ Labs — All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default App;
