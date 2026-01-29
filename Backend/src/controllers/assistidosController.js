import express from "express";
import assistidosEntity from '../entities/assistidos.js';
import { AppDataSource } from "../database/data-source.js";

const route = express.Router();
const assistidosRepository = AppDataSource.getRepository(assistidosEntity);


route.post("/", async (req, res) => {
    const { usuarioId, filmeId } = req.body;

    if (!usuarioId || !filmeId) {
        return res.status(400).send({
            response: "Usuário e filme são obrigatórios!"
        });
    }

    const newAssistido = assistidosRepository.create({
        usuario: { id: usuarioId },
        filme: { id: filmeId }
    });

    try {
        await assistidosRepository.save(newAssistido);
        return res.status(201).send({
            response: "Filme assistido cadastrado com sucesso!"
        });
    } catch (err) {
        return res.status(500).send({
            response: `Houve um erro: ${err}`
        });
    }
});

route.get("/check", async (req, res) => {
    const { usuarioId, filmeId } = req.query;

    try {
        const assistido = await assistidosRepository.findOne({
            where: {
                usuario: { id: usuarioId },
                filme: { id: filmeId }
            }
        });

        return res.status(200).send({ watched: !!assistido });
    } catch (err) {
        return res.status(500).send({ response: `Erro: ${err}` });
    }
});

route.get("/:userId", async (req, res) => {
    const { userId } = req.params;

    try {
        const assistidos = await assistidosRepository.find({
            where: {
                usuario: { id: userId }
            },
            relations: ["filme"]  // <- faz o INNER JOIN automático
        });

        return res.status(200).send(assistidos);
    } catch (err) {
        return res.status(500).send({ response: `Erro: ${err}` });
    }
});


route.put("/", async (req, res) => {
    const { id, usuarioId, filmeId } = req.body;

    if (!id) {
        return res.status(400).send({
            response: "O ID do assistido é obrigatório para atualização!"
        });
    }

    try {
        await assistidosRepository.update(id, {
            usuario: { id: usuarioId },
            filme: { id: filmeId }
        });
        return res.status(200).send({
            response: "Dados atualizados com sucesso!"
        });
    } catch (err) {
        return res.status(500).send({
            response: `Houve um erro: ${err}`
        });
    }
});


route.delete("/", async (req, res) => {
    const { usuarioId, filmeId } = req.body;

    try{
        await assistidosRepository.delete({
            usuario: { id: usuarioId },
            filme: { id: filmeId }
        });

        return res.status(200).send({ response: "Filme removido dos assistidos." });
    } catch (err) {
        return res.status(500).send({ response: `Erro: ${err}` });
    }
});

export default route;
