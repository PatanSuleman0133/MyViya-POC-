import { StyleSheet, Text, View, Image, TouchableOpacity, Animated } from 'react-native';
import React, { useEffect, useState, useRef } from 'react';
import Card from '../../Components/AudioScreenCard';
import { MusicBG, MusicFrame, MusicLogo, MusicTrack, Up, Down, Clock, SongQueueImage } from '../../Assets/ImagesURLS';
import QueueCard from '../../Components/AudioSongsQueue';

const ArtistAudioScreen = ({ route }) => {
    const song = route.params?.song || 'Unknown Song'; 
    const position = useRef(new Animated.Value(540)).current; 
    const [isVisible, setIsVisible] = useState(false);

    const toggleVisible = () => {
        setIsVisible(prevState => !prevState);
    };

    useEffect(() => {
        const animation = Animated.timing(position, {
            toValue: isVisible ? 0 : 530,
            duration: isVisible ? 300 : 800,
            useNativeDriver: true,
        });

        animation.start();
        return () => {
            position.stopAnimation();
        };
    }, [isVisible, position]);

    return (
        <View testID='audio-screen' style={styles.container}>
            <Card MusicBG={MusicBG} MusicLogo={MusicLogo} />
            <View style={styles.textContainer}>
                <Text style={styles.text}>{song}</Text>
            </View>
            <Text style={styles.miniText}>Viya</Text>
            <Image testID='music-track' source={MusicTrack} style={styles.Track} />
            <View style={styles.timeContainer}>
                <Text style={styles.Time}>8:46</Text>
                <Text style={styles.Time}>15:40</Text>
            </View>
            <Image testID='frame-image' source={MusicFrame} style={styles.Frame} />

            <Animated.View
                style={[
                    styles.Box,
                    { transform: [{ translateY: position }] },
                ]}
            >
                <TouchableOpacity testID='toggle-button' onPress={toggleVisible}>
                    <Image
                        testID='toggle-icon'
                        source={isVisible ? Down : Up}
                        style={styles.AnimeImage}
                    />
                </TouchableOpacity>
                <QueueCard
                    SongQueueImage={SongQueueImage}
                    Clock={Clock}
                    title={song}
                />
            </Animated.View>
        </View>
    );
};

export default ArtistAudioScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    textContainer: {
        marginTop: 24,
        alignSelf: 'center',
        width: 352,
        height: 55,
    },
    text: {
        fontFamily: 'montserrat',
        color: '#000000',
        fontWeight: '700',
        fontSize: 20,
        lineHeight: 24.38,
        textAlign: 'center',
    },
    miniText: {
        marginTop: 8,
        marginLeft: 26,
        fontFamily: 'montserrat',
        fontWeight: '400',
        fontSize: 16,
        lineHeight: 19.5,
        color: '#7F7770',
    },
    Track: {
        marginTop: 22,
        marginLeft: 26,
        width: 355,
        height: 19,
    },
    timeContainer: {
        marginTop: 2,
        marginLeft: 26,
        width: 355,
        height: 17,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    Time: {
        fontSize: 14,
        lineHeight: 16.71,
        fontWeight: '500',
        color: '#4E4540',
    },
    Frame: {
        marginTop: 20,
        width: 292,
        height: 80,
        alignSelf: 'center',
    },
    Box: {
        position: 'absolute',
        width: '100%', 
        height: 589,
        bottom: 0, 
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },
    AnimeImage: {
        alignSelf: 'center',
        width: 129.27,
        height: 52,
        backgroundColor: '#FDF5F0',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },
});
