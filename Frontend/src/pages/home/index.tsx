import React, { useState, useEffect } from "react";
import { ScrollView, View, TextInput } from "react-native";
import { styles } from "./style";
import RandomView from "../../Components/RandomView";
import {MaterialIcons} from '@expo/vector-icons';
import SearchResults from "../../Components/SearchResults";
import { backURL } from "../../../utils/utils";
import { useRoute } from "@react-navigation/native";

export default function Home(){

    const route = useRoute();

    const {idUsuario}:any = route.params;

    const [search, setSearch] = useState('');
    const [randomMovies, setRandomMovies] = useState()
    const [terrorMovies, setTerrorMovies] = useState()
    const [acaoMovies, setAcaoMovies] = useState()

    useEffect(() => {
        async function getRandomMovies() {
            try {
                const res = await fetch(`http://${backURL}:3333/filme/random`);
                const data = await res.json();

                setRandomMovies(data.response);
            } catch (err) {
                console.error("Erro ao buscar filmes:", err);
            }
        }

        async function getHorrorMovies() {
            try {
                const res = await fetch(`http://${backURL}:3333/filme/random/Horror`);
                const data = await res.json();

                setTerrorMovies(data.response);
            } catch (err) {
                console.error("Erro ao buscar filmes:", err);
            }
        }

        async function getAcaoMovies() {
            try {
                const res = await fetch(`http://${backURL}:3333/filme/random/Action`);
                const data = await res.json();

                setAcaoMovies(data.response);
            } catch (err) {
                console.error("Erro ao buscar filmes:", err);
            }
        }

        getRandomMovies();
        getHorrorMovies();
        getAcaoMovies();

    }, []
    );

    return(
        <View style={styles.container}>
            <View style={styles.inputView}>
                <TextInput style={styles.input} 
                placeholder="Pesquisar Título"
                value={search}
                onChangeText={setSearch}></TextInput>
                <MaterialIcons name="search" size={22} color={"#00000060"}/>
            </View>
            
            {!search?
                <ScrollView showsVerticalScrollIndicator={false}>
                    <RandomView 
                        idUsuario={idUsuario}
                        filmes={randomMovies}
                        titulo='Recomendações'
                        />

                    <RandomView
                        idUsuario={idUsuario}
                        filmes={terrorMovies}
                        titulo='Terror'
                    />

                    <RandomView 
                        idUsuario={idUsuario}
                        filmes={acaoMovies}
                        titulo='Ação'
                    />
                </ScrollView>
            :
                <View style={{flex: 1, width: '100%', alignItems: 'center'}}>
                    <SearchResults
                    search={search}
                    idUsuario={idUsuario}/>
                </View>
            }
            
        </View>

    )
}