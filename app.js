//llamando librerias
import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";


const app = express(); //creando un servidor local

app.get("/papeleria", (req, res)=>{
    res.send("Bienvenido a la papeleria")
})

app.get("/utma", (req, res)=>{
    res.send("Bienvenido a la utma")
})

app.listen(3000, () => {
    console.log("funciona el servidor 4000")})
