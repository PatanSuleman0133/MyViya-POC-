import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import MiniBox from './LocalEventMiniCard';
import { Location, Calender } from '../Assets/ImagesURLS';

const EventCard = ({ image, title, date, location, onPress }) => {
    return (
        <TouchableOpacity testID='event-card' style={styles.card} onPress={onPress}>
            <Image testID='images' source={image} style={styles.image} />
            <View style={styles.textBox}>
                <Text style={styles.text}>{title}</Text>
                <View style={styles.box}>
                    <MiniBox image={Calender} text={date} />
                    <MiniBox image={Location} text={location} />
                </View>
            </View>
        </TouchableOpacity>
    );
};

export default EventCard;

const styles = StyleSheet.create({
    card: {
        width: 371,
        height: 116,
        backgroundColor: '#FFFFFF',
        flexDirection: "row",
        marginBottom: 4,
    },
    image: {
        marginTop: 9,
        marginLeft: 15,
        width: 70,
        height: 96,
        backgroundColor: '#FFFFFF',
        borderRadius: 4,
    },
    textBox: {
        marginTop: 9,
        marginLeft: 15,
        width: 253,
        height: 94,
    },
    text: {
        fontFamily: 'montserrat',
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '700',
        textAlign: 'left',
        color: "#000000",
    },
    box: {
        width: 246,
        height: 44,
    },
});