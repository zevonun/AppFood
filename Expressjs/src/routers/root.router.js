import express from "express";
import articlesRouter from "./articles.router.js";

const rootRouter = express.Router();

rootRouter.use("/articles", articlesRouter);

export default rootRouter;