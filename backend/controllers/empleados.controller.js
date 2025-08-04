import { ModeloDesempleados, ModeloEmpleados } from "../models/empleados.model.js"
ModeloEmpleados.create({
    name: "Panchito",
    edad: 23,
    sueldo: 24000
},
{
    name: "Rosita",
    edad: 23,
    sueldo: 70000}),
ModeloDesempleados.create({
    name: "Juanito",
    edad: 23,
    sueldo: 24000
})
export const test = ()=>{
    console.log("Funciona para llamar al contralador desde app.js")
}