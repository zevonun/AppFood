import express from "express";
import { articlesController } from "../controllers/articles.controller.js";

const articlesRouter = express.Router();

articlesRouter.get("", articlesController.findAll);

export default articlesRouter;