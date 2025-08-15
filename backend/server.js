import express from "express";
import cors from "cors";
import gamesRoutes from "./routes/games.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/games", gamesRoutes);

app.listen(5000, () => console.log("Backend running on port 5000"));
