import express from "express";
import rootRouter from "./src/routers/root.router.js";


const app = express();

app.get("/",(request,response,next)=>{
    response.json("Hello Expressjs");
});

app.use("/api", rootRouter);

const Port = 3069;
app.listen(Port,()=>{
    console.log(`Server is running on port: ${Port}`);
});

// js Version cũ: CommonJS
// const express = require("express");

//Es6: Phiên bản nâng cấp rất nhiều của js

//Js Version mới: es-Module
//import express from "express"
