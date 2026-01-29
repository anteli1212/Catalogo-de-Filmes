import express from "express";
import {userRepository} from "./userController.js";
import { IsNull } from "typeorm";

const route = express.Router();

route.post("/", async (request, response) => {
    const {email, password} = request.body;

    const user = await userRepository.findOneBy({email, password, deletedAt: IsNull()});

    if(!user){
        return response.status(401).send({"response": "Erro ao logar, email ou senha inválidos"});
    }

    return response.status(200).send({"response": "Login realizado com sucesso"});
});

export default route;