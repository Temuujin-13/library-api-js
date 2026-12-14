import express from "express";
import booksRouter from "./routes/books.router.js";
import { logger } from "./middlewares/logger.js";
import { notFound, errorHandler } from "./middlewares/error.js";
import { users, findUserById, findByEmail, countAdmins } from "./users.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);

function sanitizeUser(user) {
  const { password, ...safeUser } = user;
  return safeUser;
}

app.get("/", (req, res) => {
  res.json({ message: "Library API", version: "1.0.0" });
});

app.use("/books", booksRouter);

app.get("/users", (req, res) => {
  const { email } = req.query;

  if (email) {
    const found = findByEmail(String(email));
    if (!found) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.json(sanitizeUser(found));
  }

  res.json({
    adminCount: countAdmins(),
    users: users.map(sanitizeUser),
  });
});

app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = findUserById(id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(sanitizeUser(user));
});

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});