import { Schema,model } from "mongoose";//se usan llaves cuando se importa algo especifico
const EsquemaEmpleados = new Schema({
    name: String,
    edad: Number,
    sueldo: Number
})
export const ModeloEmpleados = new model('Tabla Empleados', EsquemaEmpleados);//empleados es el nombre de la coleccion
export const ModeloDesempleados = new model('Tabla Desempleados', EsquemaEmpleados);//empleados es el nombre de la coleccion