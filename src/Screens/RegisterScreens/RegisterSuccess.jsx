import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'

const RegisterSuccess = ({ onPress,text }) => {
    return (
        <View testID='register-success' style={styles.container} >
            <Text style={styles.text}>{text} </Text>
            <TouchableOpacity style={styles.Button} onPress={onPress}>
                <Text style={styles.buttonText}>
                    Okay
                </Text>
            </TouchableOpacity>
        </View>
    );
};

export default RegisterSuccess;

const styles = StyleSheet.create({
    container: {
        width: 359,
        height: 228,
        borderRadius: 14,
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: 'lightgray',
        borderWidth: 0.5,
    },
    text: {
        fontFamily: "gotham rounded",
        fontWeight: "700",
        alignSelf:'center',
        color: "#0098BA",
        paddingTop: 73,
        fontSize: 16,
        lineHeight: 17,
    },
    Button: {
        marginTop: 50,
        width: 316,
        backgroundColor: '#F36F31',
        height: 50,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 6,
        marginBottom: 30,
    },
    buttonText: {
        fontSize: 16,
        color: '#FFFFFF',
        fontWeight: "bold",
    },
});