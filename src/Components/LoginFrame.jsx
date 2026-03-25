import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { LoginMask } from '../Assets/ImagesURLS';
const LoginFrame = ({onPress}) => {
    return (
        <TouchableOpacity testID='frame-button' style={styles.container} onPress={onPress} >
            <Image testID='image' source={LoginMask} 
            style={styles.image}/>
            <View style={styles.container2}>
                <Text style={styles.LoginText}>Login</Text>
                <View style={styles.textContainet}>
                <Text style={styles.text}>Bill Pay, Promotions, Support & More </Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};

export default LoginFrame;
const styles = StyleSheet.create({
    container: {
        width: 176,
        height: 160,
        backgroundColor:'#FFFFFF'
    },
    image:{
        width:176,
        height:160,
        borderRadius:6,
    },
    container2:{
        marginTop:'50%',
        borderBottomRightRadius:6,
        borderBottomStartRadius:6,
        position:'absolute',
        width:176,
        height:72,
        backgroundColor:'#F36F21'
    },
    textContainet:{
        width:157,
        height:30,
        alignSelf:'center',
        alignItems:'center'
    },
    LoginText:{
        fontFamily:'montserrat',
        color:'#FFFFFF',
        fontSize:20,
        fontWeight:'700',
        alignSelf:'center',
        lineHeight:24.38,
        marginBottom:5,
    },
    text:{
        fontFamily:'montserrat',
        textAlign:'center',
        fontSize:12,
        color:'#FFFFFF',
        lineHeight:14.63,
        fontWeight:'400',
    },
});