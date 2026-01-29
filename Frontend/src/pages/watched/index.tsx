import React from "react";

import { Text, View } from "react-native";

import { useRoute } from "@react-navigation/native";
import { styles } from "./style";
import AssistidosResults from "../../Components/AssistidosResults";

export default function Watched(){

    const route = useRoute();
    const {idUsuario}:any = route.params;

    return(
        <View style={styles.container}>
            <Text style={styles.titulo}>
                Filmes Assistidos
            </Text>

            <AssistidosResults 
            idUsuario={idUsuario}/>
        </View>

    )
}