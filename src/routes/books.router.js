import { Router } from "express";
import * as c from "../controllers/books.controller.js"; // Алдаа 01 засвар: өөрийн бичсэн контроллер файлд .js өргөтгөл нэмсэн[cite: 5]

const router = Router();

router.get("/", c.list);
router.get("/search", c.search); // Алдаа 07 засвар: тодорхой /search замыг /:id-аас дээр байрлуулж "search"-ийг id гэж уншихаас сэргийлсэн[cite: 11]
router.get("/:id", c.getOne); // Алдаа 07 засвар: хувьсагчтай /:id замыг /search-ийн доор тавьсан[cite: 11]
router.post("/", c.create);
router.patch("/:id", c.update);
router.delete("/:id", c.remove);

export default router;