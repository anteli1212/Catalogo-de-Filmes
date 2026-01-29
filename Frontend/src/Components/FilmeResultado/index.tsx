import React, { useState, useEffect } from "react";
import { Text, View, Image, TouchableOpacity, ScrollView } from "react-native";
import {MaterialIcons} from '@expo/vector-icons';
import { styles } from "./style";
import { backURL } from "../../../utils/utils";


export default function FilmeResultado({idFilme, idUsuario, titulo, diretor, ano, capa}:any){
    const [watched, setWatched] = useState(false)

    useEffect(()=>{
        async function checkWatched() {
            try {
                const res = await fetch(`http://${backURL}:3333/assistidos/check?usuarioId=${idUsuario}&filmeId=${idFilme}`);
                const json = await res.json();
                
                setWatched(json.watched);
            } catch (e) {
                console.log("Erro ao verificar filme assistido:", e);
            }
        }

        checkWatched();
    }, [])


    function postWatched(){
        try{
            fetch(`http://${backURL}:3333/assistidos`, {
                method: "POST",
                headers: {
                "Content-Type": "application/json"
                },
                body: JSON.stringify({ usuarioId: idUsuario, filmeId: idFilme })
            })
        }catch(e){
        }
    }

    function deleteWatched(){
        try{
            fetch(`http://${backURL}:3333/assistidos`, {
                method: "DELETE",
                headers: {
                "Content-Type": "application/json"
                },
                body: JSON.stringify({ usuarioId: idUsuario, filmeId: idFilme })
            })
        }catch(e){
        }
    }

    function toggleWatched() {
        const newState = !watched;
        setWatched(newState);

        if (newState) {
            postWatched();
        } else {
            deleteWatched();
        }
    }

    return(
        <View style={styles.upperContainer}>
            <View style={styles.container}>
                <Image source={{uri: capa}} style={styles.capa}/>

                <View style={styles.info}>
                    <View style={{flex: 1}}>
                        <Text style={{fontSize: 18, fontWeight: 'bold'}}>{titulo}</Text>
                        <Text style={{fontSize: 14, color: '#00000080', marginBottom: 20}}>{ano}, Dirigido por {diretor}</Text>
                    </View>
                    
                    <TouchableOpacity activeOpacity={0.4} onPress={toggleWatched}>
                        <MaterialIcons name={watched? "visibility-off": "visibility"} size={30}></MaterialIcons>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.linha}></View>
        </View>
    );
}