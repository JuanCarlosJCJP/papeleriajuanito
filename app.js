//llamando librerias
import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";


const app = express(); //creando un servidor local

app.get("/endpoint1", (req, res)=>{
    res.send("este es el enpoint1")
})

app.get("/endpoint2", (req, res)=>{
    res.send("este es el enpoint2")
})

app.get("/endpoint3", (req, res)=>{
    res.send("este es el enpoint3")
})

app.get("/endpoint4", (req, res)=>{
    res.send("este es el enpoint4")
})  

app.get("/endpoint5", (req, res)=>{
    res.send("este es el enpoint5")
})  

app.listen(3000, () => {
    console.log("funciona el servidor 3000")})
