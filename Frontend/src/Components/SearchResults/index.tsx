import React, { useEffect, useState } from "react";

import { Text, View, FlatList } from "react-native";

import {styles} from "./style"
import FilmeResultado from "../FilmeResultado";
import { backURL } from "../../../utils/utils";

export default function SearchResults({search, idUsuario}:any){
    const [filmes, setFilmes] = useState();

    useEffect(() => {
        async function getMovies(){
            try {
                const res = await fetch(`http://${backURL}:3333/filme/${search}`);
                const data = await res.json();

                setFilmes(data.response);
            } catch (err) {
                console.error("Erro ao buscar filmes:", err);
            }
        }

        getMovies();
    }, [search])

    return(
        <View style={styles.container}>

            <FlatList 
            data={filmes}
            keyExtractor={(item) => item.id}
            renderItem={({item}) => (
                <FilmeResultado 
                idFilme={item.id}
                idUsuario={idUsuario}
                titulo={item.nome}
                diretor={item.diretor}
                ano={item.ano}
                capa={item.capa}/>
            )}
            showsVerticalScrollIndicator={false}
            />
        </View>
    );
}