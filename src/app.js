import express from "express";
const app = express();
const PORT = 4000;
app.get("/", (req, res) => {
 res.json({
 message: "Library API",
 version: "1.0.0"
 });
});
app.listen(PORT, () => {
 console.log("http://localhost:3000");
});
app.get("/health", (req, res) => {
 res.status(200).json({
 status: "ok",
 uptime: process.uptime()
 });
});
app.get("/profile", (req, res) => {
 res.json({
 name: "Bat",
 role: "USER",
 email: "bat@example.com"
 });
});
app.get("/books/:id", (req, res) => {
 const id = Number(req.params.id);
 res.json({
 id: id,
 title: "Node.js Basics"
 });
});
app.get("/about", (req, res) => {
  res.status(200).json({
    name: "library-api-js",
    version: "1.0.0",
    author: "b temuujin",
  });
});
app.get("/students", (req, res) => {
  res.status(200).json([
    { id: 1, name: "Bold", course: 3 },
    { id: 2, name: "Saraa", course: 3 },
    { id: 3, name: "Tuguldur", course: 2 },
  ]);
});
app.get("/courses", (req, res) => {
  res.status(200).json([
    { code: "BED411", title: "Backend Development" },
    { code: "UID301", title: "UI/UX Design Systems" },
  ]);
});

app.listen(PORT, () => console.log(PORT));