import express from "express";
import rootRouter from "./src/routers/root.router.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import { logApi } from "./src/common/middlewares/log-api.middleware.js";
import { appError } from "./src/common/helpers/app-err.helper.js";
import { initLoginGooglePassport } from "./src/common/passport/login-google.passport.js";


const app = express();

// app.use((req, res, next) => {
//     console.log(req.headers);

//     res.setHeader("access-control-allow-methods", "GET, HEAD, POST, PUT, DELETE");
//     res.setHeader("access-control-allow-headers", "content-type");
//     res.setHeader("access-control-allow-origin", "http://localhost:3000");
//     next();
// });
app.use(cors({ origin: "http://localhost:3000" }));

// để lấy được body 
app.use(express.json());
// để lấy được cookie
app.use(cookieParser());
app.use(logApi);
initLoginGooglePassport();


app.use("/api", rootRouter);
app.use(appError);

const PORT = 3069;
app.listen(PORT, () => {
    console.log(`Server online at port: ${PORT}`);
});

// js Version cũ: common-js
// const express =  required("express")

// ES6: phiên bản nâng cấp rất rất nhiều của js

// js Version mới: es-module
// import express from "express"

// npx prisma db pull: kéo database vào code và tạo ra model
// npx prisma generate: tạo ra object CLIENT để sử dụng trong code (để dev)

// EXPRESSS verssion <5: phải bắt try/catch trong controller
