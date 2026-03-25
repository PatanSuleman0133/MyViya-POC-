import { StyleSheet, Text, View,Image } from 'react-native'
import React from 'react'
import LoginButton from '../Components/LoginButton';

const ForgetPasswordPop = ({message, image, btnName, onPress}) => {
    return (
        <View testID='forgot-pop' style={styles.popUp}>
            <Image testID='image' source={image} style={styles.image} />
            <View style={styles.textBox}>
                <Text style={styles.boxText}>{message}</Text>
            </View>
            <View style={styles.boxButtonContainer}>
                <LoginButton name={btnName} onPress={onPress} />
            </View>
        </View>
    );
};

export default ForgetPasswordPop;

const styles = StyleSheet.create({
    popUp: {
        marginTop: '50%',
        position: "absolute",
        backgroundColor: "#FFFFFF",
        width: 359,
        height: 232,
        borderRadius: 16,
        // Shadow for iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 }, 
        shadowOpacity: 0.25, 
        shadowRadius: 10, 
        // Shadow for Android
        elevation: 10, 
    },
    image: {
        marginTop: 15,
        width: 63,
        height: 53,
        alignSelf: "center",
    },
    textBox: {
        marginTop:10,
        alignSelf: "center",
        width: 241,
        height: 51,
        backgroundColor:'#FFFFFF',
    },
    boxText: {
        fontFamily: "montserrat",
        fontSize: 13,
        color: '#7F7770',
        lineHeight:17,
        textAlign:"center"
    },
    boxButtonContainer:{
        marginTop:20,
        alignSelf:'center',
    },
})