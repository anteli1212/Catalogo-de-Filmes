import React, { useState } from "react"
import { Alert, Image, Text, TextInput, TouchableOpacity, View } from "react-native"
import { MaterialIcons } from '@expo/vector-icons';
import {styles} from "./style";
import Logo from "./../../assets/logo.webp";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { backURL } from "../../../utils/utils";

export default function Login(){
    const navigation = useNavigation<NavigationProp<any>>();

    const [email, setEmail] = useState('guilherme.dotelilima@gmail.com');
    const [password, setPassword] = useState('123456');
    const [showPassword, setShowPassword] = useState(true);

    function getLogin(){
        try{
            if(!email || !password){
                return Alert.alert("Atenção", "Informe os campos obrigatórios")
            }

            fetch(`http://${backURL}:3333/login`, {
                method: "POST",
                headers: {
                "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            }).then(async (res) => {
                const data = await res.json();
                if (res.status === 200) {
                    Alert.alert("Sucesso", data.response);

                const res = await fetch(`http://192.168.15.119:3333/user/${email}`);
                const dataUser = await res.json();

                const userId = dataUser.response[0].id;
                    navigation.navigate("BottomRoutes", { idUsuario: userId });
                } else {
                    Alert.alert("Erro", data.response);
                }
            }).catch((err) => {
                Alert.alert("Erro de conexão", err.message);
            });
        }catch(e){
            Alert.alert(`Ocorreu um erro, ${e}`)
        }
    }

    return(
        <View style={styles.container}>
            
            <View style={styles.topBox}>
                <Image source={Logo} style={styles.logo}></Image>
                <Text style={styles.title}>Bem Vindo de Volta!</Text>
            </View>

            <View style={styles.midBox}>
                <View style={styles.inputView}>
                    <TextInput style={styles.input} 
                    placeholder="Endereço Email"
                    value={email}
                    onChangeText={setEmail}></TextInput>
                    <MaterialIcons name="email" size={22} color={"#00000060"}/>
                </View>

                <View style={styles.inputView}>
                    <TextInput style={styles.input} 
                    placeholder="Senha"
                    secureTextEntry = {showPassword}
                    value={password}
                    onChangeText={setPassword}
                    >
                    </TextInput>

                    <TouchableOpacity onPress={() => {setShowPassword(!showPassword)}}>
                        <MaterialIcons name={showPassword? "visibility":"visibility-off"} size={22} color={"#00000060"}/>
                    </TouchableOpacity>

                </View>
            </View>

            <View style={styles.bottomBox}>
                <TouchableOpacity activeOpacity={0.6} style={styles.button} onPress={() => {getLogin()}}>
                    <Text style={styles.buttonText}>ENTRAR</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}