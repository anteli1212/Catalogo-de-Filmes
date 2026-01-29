import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container:{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 20,
    },
    inputView:{
        marginTop: 60,
        flexDirection: 'row-reverse',
        borderColor: '#D6D6D6',
        borderWidth: 1,
        borderRadius: 20,
        alignItems: 'center',
        height: 60,
        marginBottom: 30,
        backgroundColor: '#D6D6D6',
        width: '90%',
    },
    input:{
        width: '90%',
        height: '100%',
        borderRadius: 40,
        justifyContent: 'center',
        paddingHorizontal: 15,
    },
})