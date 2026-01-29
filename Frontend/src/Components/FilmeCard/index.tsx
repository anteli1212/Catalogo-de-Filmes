import React, { useEffect, useState } from "react";
import { View, Image, TouchableOpacity } from "react-native";
import { styles } from "./style";
import {MaterialIcons} from '@expo/vector-icons';
import { backURL } from "../../../utils/utils";


export default function FilmeCard({idFilme, idUsuario, capa, size}:any){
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
        <View style={styles.container}>
            <Image source={{uri: capa}} style={size === 1? styles.capaGrande : styles.capaPequena}/>
            
            <TouchableOpacity activeOpacity={0.4} onPress={toggleWatched}>
                <MaterialIcons name={watched? "visibility-off": "visibility"} size={25}></MaterialIcons>
            </TouchableOpacity>
        </View>
    );
}