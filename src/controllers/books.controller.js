import { prisma } from "../db.js";

export async function list(req, res) {
  const books = await prisma.book.findMany({
    where: req.query.q
      ? {
          title: {
            contains: String(req.query.q),
            mode: "insensitive",
          },
        }
      : undefined,
    include: { author: true },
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
    include: { author: true },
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
    include: { author: true },
  });

  if (!book) {
    return res.status(404).json({ message: "Not found" });
  }

  res.json(book);
}

export async function create(req, res) {
  const { title, price, authorId, isAvailable } = req.body || {};

  if (!title || typeof price !== "number" || typeof authorId !== "number") {
    return res.status(400).json({ message: "Incomplete information" });
  }

  const author = await prisma.author.findUnique({
    where: { id: authorId },
  });
  if (!author) {
    return res.status(404).json({ message: "Not found" });
  }

  const book = await prisma.book.create({
    data: {
      title,
      price,
      authorId,
      ...(isAvailable !== undefined && { isAvailable }),
    },
    include: { author: true },
  });

  res.status(201).json(book);
}

export async function update(req, res) {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "wrong id" });
  }

  const { title, price, isAvailable, authorId } = req.body || {};
  const data = {};
  if (title !== undefined) data.title = title;
  if (price !== undefined) data.price = price;
  if (isAvailable !== undefined) data.isAvailable = isAvailable;
  if (authorId !== undefined) data.authorId = authorId;

  try {
    const book = await prisma.book.update({
      where: { id },
      data,
      include: { author: true },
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