import { StyleSheet, Text, TouchableOpacity,View } from 'react-native'
import React from 'react'

const RegisterButton = ({name, onPress}) => {
    return (
        <View testID='register-button'>
            <TouchableOpacity style={styles.Button} onPress={onPress}>
                <Text style={styles.buttonText}>
                    {name}
                </Text>
            </TouchableOpacity>
        </View>
    )
};

export default RegisterButton;

const styles = StyleSheet.create({
    Button: {
        width: 365,
        backgroundColor: '#F36F31',
        height: 50,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 6,
        marginBottom:30,
      },
      buttonText: {
        fontSize: 16,
        color: '#FFFFFF',
        fontWeight: "bold",
      },
})