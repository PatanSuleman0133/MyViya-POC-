import { StyleSheet, TouchableOpacity, View, Image } from 'react-native'
import React from 'react'

const ArtistDetailsOptions = ({ reel, music, gallery, ReelsOn, ReelsOff, SongsOn, SongOff, GalleryOn, GalleryOff, onPress1, onPress2, onPress3 }) => {
    return (
        <View testID='artist-options' style={styles.container2}>
            <TouchableOpacity testID='press1' onPress={onPress1}>
                <Image testID='image1' source={reel ? ReelsOn : ReelsOff} style={styles.image} />
            </TouchableOpacity>
            <TouchableOpacity testID='press2'  onPress={onPress2}>
                <Image testID='image2' source={music ? SongsOn : SongOff} style={styles.image} />
            </TouchableOpacity>
            <TouchableOpacity testID='press3' onPress={onPress3}>
                <Image testID='image3' source={gallery ? GalleryOn : GalleryOff} style={styles.image} />
            </TouchableOpacity> 
        </View>
    );
};

export default ArtistDetailsOptions;

const styles = StyleSheet.create({
    image: {
        width: 116,
        height: 46,
        backgroundColor: "#FFFFFF",
        marginRight: 8,
    },
    container2: {
        flexDirection: 'row',
        width: 375,
        height: 46,
    },

});