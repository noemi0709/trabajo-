import cors from 'cors';
import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import {test} from './backend/controllers/empleados.controller.js'; // Import the test function

dotenv.config();
mongoose.connect(process.env.urldb)
.then(() => {
    console.log('Funciona la base de datos')
})
.catch((error) => {
    console.log("Error de conexion a la base de datos: ", error);
})
const app = express();
app.use(cors()); //da seguridad al servidor
app.listen(40000, () => {
    console.log('Escuchando al servidor');
})
test();