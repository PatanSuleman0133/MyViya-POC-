import { StyleSheet, Text, TouchableOpacity } from 'react-native'
import React from 'react'

const StoreLocationButton = ({ name, text }) => {
    return (
        <TouchableOpacity testID='storelocation-button' style={styles.button}>
            <Text style={[styles.buttonText, { fontWeight: '600', fontSize: 16, lineHeight: 19.5 }]}>{name}</Text>
            <Text style={styles.buttonText}>{text}</Text>
        </TouchableOpacity>
    )
}

export default StoreLocationButton

const styles = StyleSheet.create({
    button: {
        backgroundColor: "#F36F21",
        width: 341,
        height: 50,
        borderRadius: 6,
        alignSelf: "center",
        alignItems: "center",
        justifyContent: "center",
    },
    buttonText: {
        color: "#FFFFFF",
        fontFamily: "montserrat",
        fontWeight: "300",
        fontSize: 12,
        lineHeight: 14.63,
    },
})