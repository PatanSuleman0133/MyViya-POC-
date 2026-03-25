import { StyleSheet, Image, View, TextInput, TouchableOpacity, Text } from 'react-native'
import React, { useState } from 'react'
import { eye,eyeOff } from '../Assets/ImagesURLS';

const LoginText = ({ placeholder, value, onChangeText, password, image, errorColor}) => {
    const [isPassword, setIsPassword] = useState(password);
    const togglePassword = () => {
        setIsPassword((prevState) => !prevState);
    };
    return (

        <View testID='container' style={[styles.textInput,{borderColor:errorColor?'red':'#0098BA'}]}>
            <Image testID='image' source={image}
                style={styles.image2} />
            <TextInput
                placeholder={placeholder}
                value={value}
                style={styles.InputText}
                onChangeText={onChangeText}
                secureTextEntry={isPassword} />
            {password && (
                <TouchableOpacity testID='button' onPress={togglePassword} style={styles.eyeContainer}>
                    {isPassword ? (
                        <Image testID='eye-image' source={eye} style={styles.image} />
                    ) : (<Image testID='eyeoff-image' source={eyeOff} style={styles.image} />)}
                </TouchableOpacity>
            )}
        </View>
    );
};

export default LoginText;

const styles = StyleSheet.create({
    textInput: {
        flexDirection: 'row',
        borderWidth: 1,
        width: 319,
        height: 55,
        borderRadius: 6,
        backgroundColor: '#FFFFFF',
        marginBottom: 15,
        padding: 10,
    },
    eyeContainer: {
        marginTop:40,
        position: 'absolute',
        right: 20,
        transform: [{ translateY: -15 }],
    },
    InputText: {
        alignSelf:"center",
        fontFamily:"montserrat",
        fontSize: 14,
        lineHeight:14.63,
        height: 50,
        backgroundColor: '#FFFFFF',
        fontWeight: '400',
        color: 'black',
    },
    image: {
        width: 16,
        height: 10,
        backgroundColor: '#FFFFFF',
    },
    image2: {
        width: 16,
        height: 16,
        marginTop: 7,
        marginRight: 10,
        marginLeft: 10,
        backgroundColor:"#FFFFFF"
    },
});