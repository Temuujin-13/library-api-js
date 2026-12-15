import express from "express";
import booksRouter from "./routes/books.router.js"; // Алдаа 01 засвар: импорт дээр .js өргөтгөл нэмсэн[cite: 5, 13]
import { logger } from "./middlewares/logger.js"; // Алдаа 01 & 03 засвар: .js өргөтгөл болон next()-тэй logger импортолсон[cite: 5, 7, 13]
import { notFound, errorHandler } from "./middlewares/error.js"; // Алдаа 01 засвар: error middleware-ийн импортод .js өргөтгөл нэмсэн[cite: 5, 13]
import { users, findUserById, findByEmail, countAdmins } from "./users.js"; // Алдаа 01 засвар: локал users.js файлд .js өргөтгөл тодорхой бичсэн[cite: 5]

const app = express();
const PORT = process.env.PORT || 3000; // Гэрийн даалгавар 03: орчны хувьсагч .env-ээс PORT уншихаар тохируулсан[cite: 15]

app.use(express.json()); // Алдаа 04 засвар: express.json()-ийг хамгийн дээр гаргаж route-уудаас өмнө req.body уншдаг болгосон[cite: 8, 13]
app.use(logger); // Алдаа 02 & 03 засвар: logger-ийг дээр байрлуулж дараагийн алхам руу дамжуулдаг болгосон[cite: 7, 8, 13]

function sanitizeUser(user) {
  const { password, ...safeUser } = user;
  return safeUser;
}

app.get("/", (req, res) => {
  res.json({ message: "Library API", version: "1.0.0" });
});

app.use("/books", booksRouter); // Алдаа 02 засвар: booksRouter-ийг /books префикстэй холбож route-уудыг зөв ажиллуулдаг болгосон[cite: 6, 13]

app.get("/users", (req, res) => {
  const { email } = req.query;

  if (email) {
    const found = findByEmail(String(email));
    if (!found) {
      return res.status(404).json({ message: "User not found" }); // Алдаа 06 засвар: 404 буцаасны дараа return хийж үргэлжлэхээс сэргийлсэн[cite: 10]
    }
    return res.json(sanitizeUser(found));
  }

  res.json({
    adminCount: countAdmins(),
    users: users.map(sanitizeUser),
  });
});

app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id); // Алдаа 05 засвар: req.params.id-г тоон утга руу хөрвүүлсэн[cite: 9]
  const user = findUserById(id);

  if (!user) {
    return res.status(404).json({ message: "User not found" }); // Алдаа 06 засвар: return хийж давхар хариу илгээхээс сэргийлсэн[cite: 10]
  }

  res.json(sanitizeUser(user));
});

app.use(notFound); // Алдаа 02 засвар: notFound-ийг бүх route-ийн доор байрлуулж жинхэнэ олдоогүй замд л 404 өгдөг болгосон[cite: 6, 8, 13]
app.use(errorHandler); // Алдаа 04 засвар: errorHandler-ийг хамгийн доор цэвэрлэгээний хэсэгт байрлуулсан[cite: 8, 13]

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});