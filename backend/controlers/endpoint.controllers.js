import { tablapapeleria} from "../models/pepelria.models";
tablapapeleria.create ({
    producto:"tijeras",
    precio:35,
    categoria: "adesivos"
},
{
producto:"Resistol",
precio: 17,
categoria: "adesivos"
})

export const test = ()=>{
    console.log("llamando al controlador")}