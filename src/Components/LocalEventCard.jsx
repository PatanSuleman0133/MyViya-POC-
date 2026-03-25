import { Image, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native'
import React, { useEffect, useRef } from 'react'
import { Image1, Image2, Image3 } from '../Assets/ImagesURLS';

const LocalEventCard = ({ onPress }) => {
    const scrollViewRef = useRef(null);
    const scrollX = useRef(0);
    const width=176;
    const Images=[Image1,Image2,Image3];

    useEffect(() => {
        const interval = setInterval(() => {
            if (scrollViewRef.current) {
                scrollX.current += 1; 
                scrollViewRef.current.scrollTo({ x: scrollX.current, animated: false });
                if (scrollX.current >= width * Images.length) {
                    scrollX.current = 0;
                }
            }
        }, 1);
        return () => clearInterval(interval);
    }, []);

    return (
        <TouchableOpacity testID='button' style={styles.container} onPress={onPress} >
            <ScrollView
                ref={scrollViewRef}
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.scroll}
            >
                
                {Images.concat(Images).map((image, index) => (
                    <Image testID='cusImage' key={index} source={image} style={styles.image} />
                ))}
            </ScrollView>
            <Text style={styles.LocalText}>Local Events</Text>
            <Text style={styles.text}>View Upcoming Events</Text>
        </TouchableOpacity>
    );
};
export default LocalEventCard;
const styles = StyleSheet.create({
    container: {
        width: 176,
        height: 190,
        backgroundColor: '#0098BA',
        borderRadius: 6,
    },
    image: {
        width: 176,
        height: 132,
    },
    container2: {
        marginTop: '50%',
        borderBottomRightRadius: 6,
        borderBottomStartRadius: 6,
        position: 'absolute',
        width: 176,
        height: 72,
        backgroundColor: '#F36F21'
    },
    LocalText: {
        fontFamily: 'montserrat',
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: '700',
        alignSelf: 'center',
        lineHeight: 24.38,
        marginBottom: 4,
    },
    text: {
        fontFamily: 'montserrat',
        textAlign: 'center',
        fontSize: 12,
        color: '#FFFFFF',
        lineHeight: 14.63,
        fontWeight: '400',
        marginBottom:7,
    },
    scroll:{
        borderRadius:6,
        width: 176,
        height: 132,
    }
});