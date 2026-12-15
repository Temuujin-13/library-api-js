import { books } from "../books.js"; // Алдаа 01 засвар: импортын замд .js өргөтгөл заавал бичиж өгсөн[cite: 5]

export function list(req, res) {
  res.json(books);
}

export function search(req, res) {
  const q = String(req.query.q || "").toLowerCase();
  const results = books.filter((b) =>
    String(b.title || "").toLowerCase().includes(q)
  );
  res.json(results);
}

export function getOne(req, res) {
  const id = Number(req.params.id); // Алдаа 05 засвар: URL-аас ирэх string id-г Number() болгож хөрвүүлэн === харьцуулалтыг зөв болгосон[cite: 9]
  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({ message: "Book not found" }); // Алдаа 06 засвар: 404 хариу буцаагаад функцээс шууд гарахын тулд return нэмсэн[cite: 10]
  }

  res.json(book);
}

export function create(req, res) {
  const { title, author } = req.body || {}; // Алдаа 04 засвар: express.json() дээш гарснаар req.body зөв задрах ба хоосон хүсэлтэд fallback өгсөн[cite: 8]

  if (!title) {
    return res.status(400).json({ message: "title is required" }); // Алдаа 06 засвар: return нэмж 400 явуулсны дараа доорх 201 код руу орж headers алдаа гарахаас сэргийлсэн[cite: 10]
  }

  const nextId =
    books.length > 0 ? Math.max(...books.map((b) => Number(b.id) || 0)) + 1 : 1;

  const newBook = {
    id: nextId,
    title,
    author: author || "Unknown",
  };

  books.push(newBook);
  res.status(201).json(newBook);
}

export function update(req, res) {
  const id = Number(req.params.id); // Алдаа 05 засвар: req.params.id-г тоо болгож хөрвүүлсэн[cite: 9]
  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({ message: "Book not found" }); // Алдаа 06 засвар: return нэмж давхар хариу илгээхээс сэргийлсэн[cite: 10]
  }

  if (req.body?.title !== undefined) {
    book.title = req.body.title;
  }
  if (req.body?.author !== undefined) {
    book.author = req.body.author;
  }

  res.json(book);
}

export function remove(req, res) {
  const id = Number(req.params.id); // Алдаа 05 засвар: req.params.id-г Number() болгож хөрвүүлсэн[cite: 9]
  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Book not found" }); // Алдаа 06 засвар: return нэмж функцээс эрт буцаасан[cite: 10]
  }

  const [deleted] = books.splice(index, 1);
  res.json(deleted);
}