import express from "express";
import {
  books,
  findBookById,
  searchByTitle,
  countAvailable,
  getBooksFromDb,
  getBookOrThrow,
} from "./books.js";
import { users, findUserById, findByEmail, countAdmins } from "./users.js";

const app = express();
const PORT = 3000;

function sanitizeUser(user) {
  const { password, ...safeUser } = user;
  return safeUser;
}

app.get("/", (req, res) => {
  res.json({ message: "Library API", version: "1.0.0" });
});

// --- BOOKS ROUTES ---
app.get("/books", async (req, res) => {
  try {
    const dbBooks = await getBooksFromDb();
    const q = req.query.q;

    if (q) {
      const filtered = dbBooks.filter((book) =>
        book.title.toLowerCase().includes(String(q).toLowerCase())
      );
      return res.json(filtered);
    }

    res.json(dbBooks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get("/books/:id", async (req, res) => {
  try {
    await getBooksFromDb();
    const id = Number(req.params.id);
    const book = getBookOrThrow(id);
    res.json(book);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// --- USERS ROUTES ---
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

// --- SERVER LISTEN ---
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});