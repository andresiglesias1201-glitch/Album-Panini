import React from "react";
import { HashRouter, Routes, Route, Link, useParams } from "react-router-dom";

const players = [
  { id: 1, name: "Lionel Messi", team: "Argentina", desc: "Capitán del equipo." },
  { id: 2, name: "Kylian Mbappé", team: "Francia", desc: "Delantero estrella." },
  { id: 3, name: "Neymar Jr", team: "Brasil", desc: "Estrella ofensiva de Brasil." },
  { id: 4, name: "Cristiano Ronaldo", team: "Portugal", desc: "Leyenda del fútbol mundial." },
  { id: 5, name: "Luka Modric", team: "Croacia", desc: "Capitán croata." },
  { id: 6, name: "Kevin De Bruyne", team: "Bélgica", desc: "Mediocampista creativo." },
  { id: 7, name: "Harry Kane", team: "Inglaterra", desc: "Delantero goleador." },
  { id: 8, name: "Pedri", team: "España", desc: "Joven talento español." },
  { id: 9, name: "Manuel Neuer", team: "Alemania", desc: "Arquero histórico." },
  { id: 10, name: "Luis Suárez", team: "Uruguay", desc: "Referente ofensivo uruguayo." }
];

function Gallery() {
  return (
    <div className="gallery">
      {players.map(player => (
        <div className="card" key={player.id}>
          <Link to={`/player/${player.id}`}>
            <h3>{player.name}</h3>
            <p>{player.team}</p>
          </Link>
        </div>
      ))}
    </div>
  );
}

function Detail() {
  const { id } = useParams();
  const player = players.find(p => p.id === parseInt(id));
  if (!player) return <h2>Jugador no encontrado</h2>;

  return (
    <div className="detail">
      <h2>{player.name}</h2>
      <h3>{player.team}</h3>
      <p>{player.desc}</p>
      <Link to="/" className="back-btn">⬅ Volver al álbum</Link>
    </div>
  );
}

function App() {
  return (
    <HashRouter>
      <h1>Álbum Mundial 2026 ⚽</h1>
      <Routes>
        <Route path="/" element={<Gallery />} />
        <Route path="/player/:id" element={<Detail />} />
      </Routes>
    </HashRouter>
  );
}

export default App;