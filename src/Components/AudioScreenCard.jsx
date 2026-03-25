import { StyleSheet, Image, View } from 'react-native'
import React from 'react'

const AudioScreenCard = ({ MusicBG, MusicLogo }) => {
    return (
        <View style={styles.box}>
            <Image testID='image1' source={MusicBG} />
            <Image testID='image2' source={MusicLogo} style={styles.logo} />
        </View>
    );
};

export default AudioScreenCard;

const styles = StyleSheet.create({
    box: {
        marginTop: 20,
        alignSelf: 'center',
        width: 355,
        height: 320,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: "center",
    },
    logo: {
        position: 'absolute',
        width: 103,
        height: 131,
    },

});