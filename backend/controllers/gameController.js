import games from "../data/games.json" assert { type: "json" };

export const getGames = (req, res) => {
  res.json(games);
};
