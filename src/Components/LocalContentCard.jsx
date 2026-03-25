import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native'
import React from 'react'

const LocalContentCard = ({ image, color, mainText, text, onPress }) => {
    return (
        <TouchableOpacity testID='button' style={[styles.card, { backgroundColor: color }]} onPress={onPress}>
            <Image testID='image' source={image} style={styles.image} />
            <View>
                <Text style={styles.text1}>{mainText}</Text>
                <Text style={styles.text2}>{text}</Text>
            </View>
        </TouchableOpacity>

    );
};
export default LocalContentCard;

const styles = StyleSheet.create({
    card: {
        width: 160,
        height: 214,
        borderRadius: 8,
    },
    image: {
        width: 160,
        height: 154,
    },
    text1: {
        marginTop: 5,
        fontFamily: 'montserrat',
        fontSize: 16,
        fontWeight: '700',
        lineHeight: 19.5,
        color: '#FFFFFF',
        textAlign: 'center',
    },
    text2: {
        marginTop: 5,
        fontFamily: 'montserrat',
        fontSize: 12,
        fontWeight: '400',
        color: "#FFFFFF",
        textAlign: "center",
        lineHeight: 14.63,
    }

});