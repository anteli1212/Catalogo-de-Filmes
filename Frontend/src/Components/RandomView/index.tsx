import React from "react";

import { Text, View, FlatList } from "react-native";

import {styles} from "./style"
import FilmeCard from "../FilmeCard";

export default function RandomView({idUsuario, filmes, titulo}:any){
    
    return(
        <View style={styles.container}>
            <Text style={styles.title}>{titulo}</Text>

            <FlatList 
            data={filmes}
            keyExtractor={(item) => item.id}
            renderItem={({item}) => (
                <FilmeCard 
                idFilme={item.id}
                idUsuario = {idUsuario}
                capa={item.capa}
                size={0}/>
            )}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            />
        </View>
    );
}