import { prisma } from "../db.js";

export async function listAuthors(req, res) {
  const authors = await prisma.author.findMany({
    include: { books: true },
  });
  res.json(authors);
}

export async function getAuthor(req, res) {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "Invalid id" });
  }

  const author = await prisma.author.findUnique({
    where: { id },
    include: { books: true },
  });

  if (!author) {
    return res.status(404).json({ message: "Not found" });
  }

  res.json(author);
}

export async function createAuthor(req, res) {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ message: "name and email required" });
  }

  try {
    const author = await prisma.author.create({
      data: { name, email },
    });
    res.status(201).json(author);
  } catch {
    return res.status(400).json({ message: "Could not create author" });
  }
}

export async function getAuthorBooks(req, res) {
  const authorId = Number(req.params.id);
  if (Number.isNaN(authorId)) {
    return res.status(400).json({ message: "Invalid id" });
  }

  const author = await prisma.author.findUnique({
    where: { id: authorId },
  });
  if (!author) {
    return res.status(404).json({ message: "Not found" });
  }

  const books = await prisma.book.findMany({
    where: { authorId },
  });
  res.json(books);
}

export async function createAuthorBook(req, res) {
  const authorId = Number(req.params.id);
  if (Number.isNaN(authorId)) {
    return res.status(400).json({ message: "Invalid id" });
  }

  const { title, price } = req.body;
  if (!title || typeof price !== "number") {
    return res.status(400).json({ message: "title and price required" });
  }

  const author = await prisma.author.findUnique({
    where: { id: authorId },
  });
  if (!author) {
    return res.status(404).json({ message: "Not found" });
  }

  const book = await prisma.book.create({
    data: { title, price, authorId },
  });
  res.status(201).json(book);
}