import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'

const ArtistDetailsMusicCard = ({ image, text, onPress }) => {
    return (
        <TouchableOpacity testID='button' style={styles.card} onPress={onPress}>
            <Image testID='image' source={image} style={styles.image} />
            <View style={styles.textContainer}>
                <Text style={styles.text}>{text} </Text>
            </View>
        </TouchableOpacity>
    );
};
 
export default ArtistDetailsMusicCard;

const styles = StyleSheet.create({
    card: {
        width: 375,
        height: 70,
        marginBottom: 10,
        flexDirection: 'row',
    },
    image: {
        width: 66,
        height: 66,
        backgroundColor: '#FFFFFF',
        marginRight: 5,
    },
    textContainer: {
        marginTop: 10,
        width: 306,
        height: 50,
    },
    text: {
        color: "#000000",
        fontFamily: 'montserrat',
        fontSize: 16,
        lineHeight: 19.5,
        fontWeight: '700'
    },
});