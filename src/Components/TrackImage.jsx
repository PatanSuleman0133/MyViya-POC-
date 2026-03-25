import { StyleSheet, Image } from 'react-native'
import React from 'react'

const TrackImage = ({ path }) => {
    return (
        <Image
            testID='track-image'
            source={path}
            style={styles.image}
        />
    )
}
export default TrackImage

const styles = StyleSheet.create({
    image: {
        width: 374,
        height: 70,
        resizeMode: 'contain',
        marginBottom:10,
        top: 4,
    },
})