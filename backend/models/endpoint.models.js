import {Schema, model} from 'mongoose'; //traer funciones de mongo 

const Esquema =new Schema({
    producto:String,
    precio:Number,
    categoria:String
})//Estructura de tabla

export const tablapapeleria = model("Papeleria", Esquema)//crea tabla de mongo 