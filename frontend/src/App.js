import React from "react";
import Navbar from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Builder from "./pages/Builder";

function App() {
  return (
    <div className="app">
      
    <Navbar />
      <main>
        <Home />
        <Builder />
      </main>

      <Footer />
    </div>
  );
}

export default App;
