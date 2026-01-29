import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container:{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%'
    },
    logo:{
        width: 200,
        height: 200,
        borderRadius: 30,
        marginTop: 30
    },
    title:{
        marginTop: 15,
        fontSize: 20,
        fontWeight: 'bold'
    },
    topBox:{
        width: '100%',
        height: '40%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    midBox:{
        width: '100%',
        height: '30%',
        paddingHorizontal: 50,
    },
    inputView:{
        flexDirection: 'row',
        borderColor: '#D6D6D6',
        borderWidth: 1,
        borderRadius: 20,
        alignItems: 'center',
        height: 60,
        marginBottom: 30,
        backgroundColor: '#D6D6D6'
    },
    input:{
        width: '90%',
        height: '100%',
        borderRadius: 40,
        justifyContent: 'center',
        paddingHorizontal: 15,
    },
    bottomBox:{
        width: '100%',
        height: '30%',
        alignItems: 'center'
    },
    button:{
        height: 60,
        width: 250,
        backgroundColor: '#256EF5',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 40,
        borderColor: '#256EF5',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 8,
        },
        shadowOpacity: 0.46,
        shadowRadius: 11.14,

        elevation: 17,
    },
    buttonText:{
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
    }
})