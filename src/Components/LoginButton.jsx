import { StyleSheet, Text, TouchableOpacity,View } from 'react-native'
import React from 'react'

const LoginButton = ({name, onPress}) => {
    return (
        <View>
            <TouchableOpacity testID='login-button' style={styles.Button} onPress={onPress}>
                <Text style={styles.buttonText}>
                    {name}
                </Text>
            </TouchableOpacity>
        </View>
    )
};

export default LoginButton;

const styles = StyleSheet.create({
    Button: {
        width: 319,
        backgroundColor: '#F36F31',
        height: 50,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 6,
        marginBottom:16,
        marginTop:5,
      },
      buttonText: {
        fontSize: 16,
        color: '#FFFFFF',
        fontWeight: "bold",
      },
})