import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'

const ChangeScreenCard = ({ userId, contact, image }) => {
    return (
        <View testID='change-screen-card' style={styles.card}>
            <Image testID='image' source={image} style={styles.image} />
            <View>
                <Text style={styles.text}>{userId}</Text>
                <Text style={[styles.text, { fontSize: 12, fontWeight: "400", lineHeight: 14.63 }]}>+91 {contact}</Text>
            </View>
        </View>
    )
}

export default ChangeScreenCard

const styles = StyleSheet.create({
    card: {
        marginTop: 5,
        width: 375,
        height: 100,
        borderBottomWidth: 0.5,
        flexDirection: "row",
        alignItems: "center",
        padding: 10,
        borderColor: "#979797",
    },
    image: {
        width: 54,
        height: 25,
        marginRight: 25,
    },
    text: {
        fontFamily: "montserrat",
        fontSize: 14,
        lineHeight: 17.07,
        color: "#4E4540",
        fontWeight: "700",
    }
})