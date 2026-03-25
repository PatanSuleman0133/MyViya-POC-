import { StyleSheet, Text, View, TextInput, Image, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { eye, eyeOff } from '../Assets/ImagesURLS';

const RegisterText = ({ name, star, value, onChangeText, placeholder, password, errorColor, editable }) => {
    const [isPassword, setIsPassword] = useState(password);

    const togglePassword = () => {
        setIsPassword((prevState) => !prevState);
    };

    return (
        <View testID='register-text'>
            <View style={{ justifyContent: "flex-start", flexDirection: 'row' }}>
                <Text style={styles.Text}>{name}</Text>
                {star &&
                    <Text style={{ color: 'tomato', fontSize: 14, fontWeight: '700', paddingLeft: 3, }}>*</Text>
                }
            </View>
            <View testID='registertext-card' style={[styles.textInput, { borderColor: errorColor ? 'red' : '#0098BA' }]}>
                <TextInput
                    placeholder={placeholder}
                    value={value}
                    style={styles.InputText}
                    onChangeText={onChangeText}
                    secureTextEntry={isPassword}
                    editable={editable}
                />
                {password && (
                    <TouchableOpacity testID='registertest-button' onPress={togglePassword} style={styles.eyeContainer}>
                        {isPassword ? (
                            <Image testID='register-eye' source={eye} style={styles.image} />
                        ) : (<Image testID='register-eyeoff' source={eyeOff} style={styles.image} />)}
                    </TouchableOpacity>
                )}
            </View>
        </View>
    )
}

export default RegisterText

const styles = StyleSheet.create({
    Text: {
        fontFamily: 'Montserrat',
        fontSize: 15,
        fontWeight: '700',
        lineHeight: 17,
        marginBottom: 15,
        color: '#0098BA',
    },
    textInput: {
        borderWidth: 1,
        width: 365,
        height: 50,
        borderRadius: 6,
        backgroundColor: '#FFFFFF',
        marginBottom: 15,
        padding: 5,
    },
    eyeContainer: {
        position: 'absolute',
        right: 20,
        top: '100%',
        transform: [{ translateY: -15 }],
    },
    InputText: {
        fontFamily: "montserrat",
        fontSize: 14,
        height: 40,
        lineHeight: 17,
        color: "#4E4540",
        backgroundColor: '#FFFFFF',
        fontWeight: '700',
    },
    image: {
        width: 16,
        height: 10,
        backgroundColor: '#FFFFFF',
    },
})