import React, { useEffect, useState } from "react";
import GameCard from "../components/GameCard";

function Home() {
  const [games, setGames] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/games")
      .then((res) => res.json())
      .then((data) => setGames(data));
  }, []);

  return (
    <div>
      <h1>KhelPathshala</h1>
      <div style={{ display: "flex", gap: "20px" }}>
        {games.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </div>
  );
}

export default Home;
