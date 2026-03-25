import { Image, StyleSheet, Text, TouchableOpacity, View, Animated } from 'react-native'
import React, { useRef, useEffect } from 'react'
import { Free, Lable, Play } from '../Assets/ImagesURLS';

const LiveTvCard = ({ onPress }) => {
    const scaleAnim = useRef(new Animated.Value(1)).current;
    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(scaleAnim, {
                    toValue: 1.5,
                    duration: 500,
                    useNativeDriver: true,
                }),
                Animated.timing(scaleAnim, {
                    toValue: 1,
                    duration: 500,
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, [scaleAnim]);

    return (
        <TouchableOpacity testID='live-tv-card' style={styles.container} onPress={onPress} >
            <Image testID='image' source={Lable} style={styles.LableImage} />
            <Image testID='image1' source={Free} style={styles.image} />
            <Animated.Image
                testID={'image2'}
                source={Play}
                style={[styles.playImage, { transform: [{ scale: scaleAnim }] }]}
            />
            <View style={styles.textContainer}><Text style={styles.text}>Watch Live TV</Text></View>
            <View style={styles.boxText}>
                <Text style={styles.boxText}>Local Channels + Artist Content</Text>
            </View>
        </TouchableOpacity>
    );
};

export default LiveTvCard;

const styles = StyleSheet.create({
    container: {
        width: 176,
        height: 190,
        backgroundColor: '#0098BA',
        borderRadius: 6,
    },
    image: {
        marginTop: 6.6,
        position: 'absolute',
    },
    LableImage: {
        width: 61.5,
        height: 72.46,
    },
    playImage: {
        position: 'absolute',
        width: 75,
        height: 75,
        marginTop: 15,
        marginLeft: 50,
    },
    textContainer: {
        marginTop: 13,
        width: 115,
        height: 68,
        alignSelf: 'center',
        alignItems: 'center'
    },
    text: {
        fontFamily: 'montserrat',
        textAlign: 'center',
        fontSize: 24,
        color: '#FFFFFF',
        lineHeight: 29.26,
        fontWeight: '700',
    },
    textBox: {
        padding: 5,
        width: 116,
        height: 24,
        alignSelf: 'center',
    },
    boxText: {
        fontFamily: 'montserrat',
        fontSize: 12,
        fontWeight: "400",
        lineHeight: 14.63,
        textAlign: 'center',
        color: '#FFFFFF'
    },

});