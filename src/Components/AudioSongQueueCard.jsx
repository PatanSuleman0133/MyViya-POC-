import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'

const AudioSongQueueCard = ({ image, title, ClockImage }) => {
    return (
        <View style={styles.songCard}>
            <Image testID='image1' source={image} style={styles.image} />
            <View style={styles.cardTextContainer}>
                <Text style={styles.title}>{title}</Text>
                <View style={styles.TimeContainer}>
                    <Image testID='image2' source={ClockImage} style={styles.ClockImage} />
                    <Text style={styles.TimeText}>15 mins</Text>
                </View>
            </View>
        </View>
    );
};
export default AudioSongQueueCard;

const styles = StyleSheet.create({
    songCard: {
        marginTop: 3,
        flexDirection: "row",
        backgroundColor: "#FFFFFF",
        width: 415,
        height: 102,
    },
    title: {
        fontWeight: "700",
        color: "#000000",
        fontSize: 14,
        lineHeight: 21,
        fontFamily: 'montserrat',
    },
    image: {
        width: 70,
        height: 70,
        marginTop: 15,
        marginLeft: 15,
    },
    cardTextContainer: {
        marginTop: 15,
        marginLeft: 10,
        width: 253,
        height: 70,
    },
    TimeContainer: {
        flexDirection: "row",
        marginTop: 8,
    },
    ClockImage: {
        width: 12,
        height: 16,
        marginRight: 5,
        backgroundColor: "#FFFFFF",
    },
    TimeText: {
        fontFamily: "montserrat",
        fontWeight: '400',
        fontSize: 12,
        lineHeight: 20,
        color: "#184466"
    },
});