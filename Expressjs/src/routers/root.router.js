import express from "express";
import articlesRouter from "./articles.router.js";
import authRouter from "./auth.router.js";

const rootRouter = express.Router();

rootRouter.use("/article", articlesRouter);
rootRouter.use("/auth",authRouter);

export default rootRouter;