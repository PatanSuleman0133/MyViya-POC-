import { StyleSheet, Image, TouchableOpacity, View } from 'react-native'
import React from 'react'

const ArtistDetailsReelCard = ({ image, onPress }) => {
    return (
        <View testID='artist-reel' style={styles.card}>
            <TouchableOpacity onPress={onPress}>
                <Image testID='image1' source={image} style={styles.image} />
            </TouchableOpacity>
            <TouchableOpacity onPress={onPress}>
                <Image testID='image2' source={image} style={styles.image} />
            </TouchableOpacity>
            <TouchableOpacity onPress={onPress}>
                <Image testID='image3' source={image} style={styles.image} />
            </TouchableOpacity>
        </View>
    );
};
export default ArtistDetailsReelCard;

const styles = StyleSheet.create({
    card: {
        width: 375,
        height: 150,
        marginBottom: 5,
        flexDirection: 'row',
    },
    image: {
        width: 120,
        height: 150,
        borderRadius: 6,
        marginRight: 6,
    },

});