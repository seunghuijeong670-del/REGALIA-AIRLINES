import React from 'react';
import './App.css';

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <span className="brand-mark">R</span>
          <div>
            <h1>REGALIA</h1>
            <p>ROYAL AIRLINES</p>
          </div>
        </div>
        <span className="status">● SYSTEM ONLINE</span>
      </header>

      <main>
        <section className="hero">
          <p className="eyebrow">THE ART OF PREMIUM AVIATION</p>
          <h2>WELCOME<br /><span>ABOARD.</span></h2>
          <p className="description">
            Experience a new standard of flight.
            Your journey begins with REGALIA.
          </p>
          <button>EXPLORE YOUR FLIGHT ↗</button>
        </section>

        <section className="dashboard">
          <div className="section-heading">
            <span>FLIGHT OPERATIONS</span>
            <span>01 / OVERVIEW</span>
          </div>

          <div className="cards">
            <article className="card">
              <span>01</span>
              <h3>PASSENGER</h3>
              <p>Premium in-flight experience</p>
              <button>PASSENGER PORTAL ↗</button>
            </article>

            <article className="card">
              <span>02</span>
              <h3>CREW</h3>
              <p>Flight crew operations</p>
              <button>CREW PORTAL ↗</button>
            </article>

            <article className="card">
              <span>03</span>
              <h3>FLIGHT SYSTEM</h3>
              <p>Simulator connection center</p>
              <button>FLIGHT SYSTEM ↗</button>
            </article>
          </div>
        </section>
      </main>

      <footer>REGALIA AIRLINES © 2026 · ALL RIGHTS RESERVED</footer>
    </div>
  );
}
