import React, { useEffect, useState } from "react";

import { View, FlatList } from "react-native";

import {styles} from "./style"
import { backURL } from "../../../utils/utils";
import FilmeCard from "../FilmeCard";

export default function AssistidosResults({idUsuario}:any){
    const [filmes, setFilmes] = useState();

        async function getMovies(){
            try {
                const res = await fetch(`http://${backURL}:3333/assistidos/${idUsuario}`);
                const data = await res.json();

                setFilmes(data);
            } catch (err) {
                console.error("Erro ao buscar filmes:", err);
            }
        }

    useEffect(() => {
        getMovies();
    }, [])

    return(
        <View style={styles.container}>

            <FlatList 
            data={filmes}
            keyExtractor={(item) => item.id}
            renderItem={({item}) => (
                <FilmeCard 
                idFilme={item.filme.id}
                idUsuario={idUsuario}
                capa={item.filme.capa}
                size={1}/>
            )}
            showsVerticalScrollIndicator={false}
            numColumns={2}
            />
        </View>
    );
}