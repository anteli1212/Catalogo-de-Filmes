import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    upperContainer:{
        marginBottom: 20,
    },
    container:{
        flexDirection: 'row',
        marginBottom: 10,

    },
    capa:{
        width: 100,
        height: 150,
        borderRadius: 10,
    },
    info:{
        width: '100%',
        flexDirection:'column',
        paddingLeft: 20,
        justifyContent: 'center',
        flexShrink: 1
    },
    linha:{
        width: '100%',
        backgroundColor: '#000',
        height: 1,
        borderRadius: 15
    }
})