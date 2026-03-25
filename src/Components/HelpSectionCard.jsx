import { StyleSheet, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'

const HelpSectionCard = ({ image, title, onPress }) => {
    return (
        <TouchableOpacity testID='button' style={styles.card} onPress={onPress}>
            <Image testID='image' source={image} style={styles.image} />
            <Text style={styles.text}>{title}</Text>
        </TouchableOpacity>
    );
};

export default HelpSectionCard;

const styles = StyleSheet.create({
    card: {
        width: 150,
        height: 120,
        backgroundColor: "#F4F4F4",
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
    },
    image: {
        width: 32,
        height: 32,
    },
    text: {
        marginTop: 5,
        fontFamily: "montserrat",
        fontSize: 12,
        lineHeight: 17,
        fontWeight: '700',
        color: "#4E450",
        textAlign: "center",
    },
});