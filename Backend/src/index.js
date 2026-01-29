import express from 'express';
import { AppDataSource } from './database/data-source.js';
import routes from './routes.js';
import cors from "cors";

const server = express();

server.use(express.json());
server.use(cors());
server.use("/", routes);

AppDataSource.initialize().then(async () =>{
    console.log("banco de dados conectado!!!")
})

server.listen(3333, () => {
    console.log("Servidor está funcionando!!!")
});