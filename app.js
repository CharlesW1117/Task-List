import express from "express";
import usersRouter from "./routes/users.js";
import tasksRouter from "./routes/tasks.js";

const app = express();
app.use(express.json());

// ✅ Mount your routers
app.use("/users", usersRouter);
app.use("/tasks", tasksRouter);

// ✅ PostgreSQL error handler
app.use((err, req, res, next) => {
  switch (err.code) {
    case "22P02":
      return res.status(400).send(err.message);
    case "23505":
    case "23503":
      return res.status(400).send(err.detail);
    default:
      next(err);
  }
});

// ✅ General error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Sorry! Something went wrong.");
});

export default app;
