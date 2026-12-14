import {
  books,
  findBookById,
  searchByTitle,
  addBook,
  updateBook,
  removeBook,
  getBooksFromDb,
} from "../books.js";

export async function list(req, res, next) {
  try {
    const dbBooks = await getBooksFromDb();
    const q = req.query.q;

    if (q) {
      const filtered = dbBooks.filter((book) =>
        book.title.toLowerCase().includes(String(q).toLowerCase())
      );
      return res.json(filtered);
    }

    res.json({
      count: dbBooks.length,
      data: dbBooks,
    });
  } catch (err) {
    next(err);
  }
}

export function getOne(req, res) {
  const id = Number(req.params.id);
  const book = findBookById(id);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  res.json(book);
}

export function create(req, res) {
  const { title, price } = req.body ?? {};
  if (!title) {
    return res.status(400).json({ message: "title is required" });
  }

  const book = addBook({ title, price });
  res.status(201).json(book);
}

export function update(req, res) {
  const id = Number(req.params.id);
  const updated = updateBook(id, req.body ?? {});

  if (!updated) {
    return res.status(404).json({ message: "Book not found" });
  }

  res.json(updated);
}

export function remove(req, res) {
  const id = Number(req.params.id);
  const ok = removeBook(id);

  if (!ok) {
    return res.status(404).json({ message: "Book not found" });
  }

  res.status(204).send();
}