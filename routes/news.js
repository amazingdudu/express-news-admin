import express from "express";
import * as controller from "../controllers/news.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", controller.getNewsList);

router.get("/:id", controller.getNewsDetail);

router.post("/", controller.createNews);

router.delete("/:id", controller.deleteNews);

router.put("/:id", controller.updateNews);

export default router;
