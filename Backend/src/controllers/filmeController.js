import express from "express";
import filmeEntity from "../entities/filme.js";
import { AppDataSource } from "../database/data-source.js";
import axios from "axios";


const route = express.Router();
const filmeRepository = AppDataSource.getRepository(filmeEntity);


route.post("/", async (req, res) => {
  const { nome, genero, diretor, ano, capa } = req.body;

  if (!nome || nome.length < 1) {
    return res.status(400).send({ response: "O nome do filme é obrigatório!" });
  }

  if (!genero || genero.length < 1) {
    return res.status(400).send({ response: "O gênero do filme é obrigatório!" });
  }

  if (!ano) {
    return res.status(400).send({ response: "O ano do filme é obrigatório!" });
  }

  if (!capa) {
    return res.status(400).send({ response: "A capa do filme é obrigatório!" });
  }
  if (!diretor) {
    return res.status(400).send({ response: "O diretor do filme é obrigatório!" });
  }

  const newFilme = filmeRepository.create({ nome, genero, diretor, ano, capa });

  try {
    await filmeRepository.save(newFilme);
    return res.status(201).send({
      response: `O filme ${nome} foi cadastrado com sucesso!`
    });
  } catch (err) {
    return res.status(500).send({ response: `Houve um erro: ${err}` });
  }
});

route.post("/import", async (req, res) => {
  const API_KEY = "4b6aab30";

  try {
    // 1️⃣ We'll pick a few words to search random movies
    const searchWords = ["devil"];
    
    const randomWord = searchWords[Math.floor(Math.random() * searchWords.length)];

    // 2️⃣ Search movies by that word
    const searchResponse = await axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${randomWord}&type=movie`);

    if (!searchResponse.data.Search) {
      return res.status(404).send({ response: "No movies found on OMDb." });
    }

    // 3️⃣ Take up to 10 movies from results
    const selected = searchResponse.data.Search.slice(0, 10);

    // 4️⃣ For each movie, get more detailed info
    const detailedMovies = await Promise.all(
      selected.map(async (movie) => {
        const detailResponse = await axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${movie.imdbID}`);
        const data = detailResponse.data;

        // Build a movie object matching your entity fields
        return {
          nome: data.Title,
          genero: data.Genre,
          diretor: data.Director,
          ano: data.Year,
          capa: data.Poster,
        };
      })
    );

    // 5️⃣ Save them into your database
    for (const m of detailedMovies) {
      const exists = await filmeRepository.findOneBy({ nome: m.nome });
      if (!exists) {
        const newMovie = filmeRepository.create(m);
        await filmeRepository.save(newMovie);
      }
    }

    return res.status(201).send({ response: `Added ${detailedMovies.length} movies from OMDb!` });
  } catch (err) {
    return res.status(500).send({ response: `Error importing movies: ${err.message}` });
  }
});

route.get("/random", async(req, res) => {

  try{
    const filmes = await filmeRepository
    .createQueryBuilder("filme")
    .orderBy("RAND()")
    .limit(8)
    .getMany()

    return res.status(200).send({response: filmes})
  }catch(err){
    return res.status(500).send({ response: `Houve um erro: ${err}` });
  }
})

route.get("/random/:gender", async(req, res) => {

  const {gender} = req.params

  try{
    const filmes = await filmeRepository
    .createQueryBuilder("filme")
    .where("filme.genero LIKE :g", { g: `%${gender}%` })
    .orderBy("RAND()")
    .limit(8)
    .getMany()

    return res.status(200).send({response: filmes})
  }catch(err){
    return res.status(500).send({ response: `Houve um erro: ${err}` });
  }
})

route.get("/:titulo", async(req, res) => {

  const {titulo} = req.params
  try{
    const filmes = await filmeRepository
    .createQueryBuilder("filme")
    .where("filme.nome LIKE :g", { g: `%${titulo}%` })
    .getMany()

    return res.status(200).send({response: filmes})
  }catch(err){
    return res.status(500).send({ response: `Houve um erro: ${err}` });
  }
})


route.get("/", async (req, res) => {
  try {
    const filmes = await filmeRepository.find();
    return res.status(200).send({ response: filmes });
  } catch (err) {
    return res.status(500).send({ response: `Houve um erro: ${err}` });
  }
});

route.put("/", async (req, res) => {
  const { id, nome, genero, diretor, ano, capa } = req.body;

  if (!id) {
    return res.status(400).send({ response: "O ID do filme é obrigatório!" });
  }

  try {
    await filmeRepository.update(id, { nome, genero, diretor, ano, capa });
    return res.status(200).send({ response: "Filme atualizado com sucesso!" });
  } catch (err) {
    return res.status(500).send({ response: `Houve um erro: ${err}` });
  }
});


route.delete("/:idFilme", async (req, res) => {
  const { idFilme } = req.params;

  try {
    await filmeRepository.delete(idFilme);
    return res.status(200).send({ response: "Filme deletado com sucesso!" });
  } catch (err) {
    return res.status(500).send({ response: `Houve um erro: ${err}` });
  }
});

export default route;
