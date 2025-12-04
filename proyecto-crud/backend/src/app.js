import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import tareasRoutes from "./routes/tareas.routes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/tareas", tareasRoutes);


export default app;
