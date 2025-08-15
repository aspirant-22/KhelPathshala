import React from "react";

function GameCard({ game }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px" }}>
      <img src={game.image} alt={game.name} width="150" />
      <h3>{game.name}</h3>
      <p>{game.description}</p>
    </div>
  );
}

export default GameCard;
