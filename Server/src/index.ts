import express, { type Express } from "express";
import cors from "cors";
import authRoutes from "./auth/authRoute.js";
import todoRoutes from "./routes/todo.route.js";
import controller from "./middleware/general.controller.js";

const app: Express = express();
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

const PORT = 8000;

app.use("/auth", authRoutes);
app.use("/todo", controller, todoRoutes);

app.listen(PORT, () => console.log("Server running..."));
