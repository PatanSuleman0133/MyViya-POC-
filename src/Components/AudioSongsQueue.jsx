import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import SongCard from '../Components/AudioSongQueueCard';

const AudioSongsQueue = ({ SongQueueImage, Clock, title }) => {
    return (
        <View style={styles.Box2}>
            <View style={styles.AnimeTextContainer}>
                <Text style={styles.AnimeText1}>Playing from</Text>
                <Text style={styles.AnimeText2}>Your Queue</Text>
            </View>
            <SongCard image={SongQueueImage} title={title} ClockImage={Clock} />
            <SongCard image={SongQueueImage} title={title} ClockImage={Clock} />
            <SongCard image={SongQueueImage} title={title} ClockImage={Clock} />
            <SongCard image={SongQueueImage} title={title} ClockImage={Clock} />
        </View>
    );
};

export default AudioSongsQueue;

const styles = StyleSheet.create({
    Box2: {
        width: 415,
        height: 537,
        backgroundColor: '#eee',
    },
    AnimeTextContainer: {
        backgroundColor: "#FFFFFF",
        padding: 5,
        width: 415,
    },
    AnimeText1: {
        marginTop: 15,
        marginLeft: 20,
        fontSize: 14,
        lineHeight: 21,
        fontWeight: "700",
        color: "#000000",
        fontFamily: 'montserrat',
    },
    AnimeText2: {
        marginLeft: 20,
        marginBottom: 10,
        fontSize: 12,
        lineHeight: 20,
        fontWeight: "400",
        color: "#184466",
        fontFamily: 'montserrat',
    },

});