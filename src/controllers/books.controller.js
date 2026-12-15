import { prisma } from "../db.js";

export async function list(req, res) {
  const books = await prisma.book.findMany({
    orderBy: { id: "asc" },
  });
  res.json(books);
}

export async function search(req, res) {
  const q = String(req.query.q || "");
  const results = await prisma.book.findMany({
    where: {
      title: {
        contains: q,
        mode: "insensitive",
      },
    },
    orderBy: { id: "asc" },
  });
  res.json(results);
}

export async function getOne(req, res) {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "wrong id" });
  }

  const book = await prisma.book.findUnique({
    where: { id },
  });

  if (!book) {
    return res.status(404).json({ message: "Not found" });
  }

  res.json(book);
}

export async function create(req, res) {
  const { title, price, isAvailable } = req.body || {};

  if (!title || typeof price !== "number") {
    return res.status(400).json({ message: "Incomplete information" });
  }

  const book = await prisma.book.create({
    data: {
      title,
      price,
      ...(isAvailable !== undefined && { isAvailable }),
    },
  });

  res.status(201).json(book);
}

export async function update(req, res) {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "wrong id" });
  }

  try {
    const book = await prisma.book.update({
      where: { id },
      data: req.body,
    });
    res.json(book);
  } catch {
    return res.status(404).json({ message: "Not found" });
  }
}

export async function remove(req, res) {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "wrong id" });
  }

  try {
    await prisma.book.delete({
      where: { id },
    });
    res.status(204).end();
  } catch {
    return res.status(404).json({ message: "Not found" });
  }
}