import React from "react";
import Header from "./header";
import Footer from "./footer";
import Products from "./collections";

function App() {
  return (
    <div>
      <Header />

      <main className="content">
        <h2>Welcome to Zorvon Grove</h2>
        <p>Explore the Our Products</p>
        <Products />
      </main>

      <Footer />
    </div>
  );
}

export default App;