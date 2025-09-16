import express from "express";
import bodyParser from "body-parser";
import authRoutes from "./routes/auth.routes";
import roleRoutes from "./routes/role.routes";
import taskRoutes from "./routes/task.routes";
import userRoutes from "./routes/user.routes";

const app = express();
app.use(bodyParser.json());

app.use("/auth", authRoutes);
app.use("/roles", roleRoutes);
app.use("/tasks", taskRoutes);
app.use("/users", userRoutes);

export default app;
