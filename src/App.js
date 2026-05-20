import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    fetch("https://rickandmortyapi.com/api/character")
      .then((res) => res.json())
      .then((data) => setCharacters(data.results || []));
  }, []);

  return (
    <div className="App">
      <header className="app-header">
        <div className="inner">
          <h1>The Rick and Morty API</h1>
        </div>
      </header>

      <main className="content">
        <div className="grid">
          {characters.map((ch) => (
            <div className="card" key={ch.id}>
              <img className="thumb" src={ch.image} alt={ch.name} />
              <div className="info">
                <h2 className="name">{ch.name}</h2>
                <div className="meta">
                  <span className={`status ${ch.status.toLowerCase()}`}></span>
                  <span className="species">{ch.status} - {ch.species}</span>
                </div>

                <p className="label">Last known location:</p>
                <p className="small">{ch.location?.name}</p>

                <p className="label">First seen (episode URL):</p>
                <p className="small">{ch.episode?.[0] || "-"}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;