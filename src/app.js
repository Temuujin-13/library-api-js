import "dotenv/config";
import express from "express";
import booksRouter from "./routes/books.router.js";
import authorsRouter from "./routes/authors.router.js";

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(express.json());

app.use("/books", booksRouter);
app.use("/authors", authorsRouter);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found", path: req.url });
});

app.use((error, req, res, next) => {
  console.error(error);
  const status = error.status ?? 500;
  res.status(status).json({ message: error.message ?? "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});