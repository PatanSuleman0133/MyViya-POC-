import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import Buttons from '../Components/RegisterButton';

const EventDetailsCard = ({ image, title, dateImage, addressImage, body, btnName, day, time, area, place }) => {
    return (
        <View testID='event-details-card'>
            <Image testID='image' source={image} style={styles.image} />
            <View style={styles.Box}>
                <Text style={styles.text}>{title}</Text>
                <View style={styles.dateContainer}>
                    <Image testID='image1' source={dateImage} style={styles.miniImage} />
                    <View style={styles.miniBox}>
                        <Text style={styles.miniText1}>{day}</Text>
                        <Text style={styles.miniText2}>{time}</Text>
                    </View>
                </View>
                <View style={styles.locationContainer}>
                    <Image testID='image2' source={addressImage} style={styles.miniImage} />
                    <View style={styles.miniBox}>
                        <Text style={styles.miniText1}>{area}</Text>
                        <Text style={styles.miniText2}>{place}</Text>
                    </View>
                </View>
                <Text style={styles.bodyText}>{body}</Text>
            </View>
            <View style={styles.buttonContainer}>
                <Buttons name={btnName} />
            </View>
        </View>
    );
};

export default EventDetailsCard;

const styles = StyleSheet.create({
    image: {
        marginTop: 10,
        alignSelf: "center"
    },
    Box: {
        marginTop: 10,
        width: 348,
        height: 360,
        alignSelf: "center",
    },
    buttonContainer: {
        marginTop: 20,
        alignSelf: 'center',
    },
    text: {
        fontFamily: 'montserrat',
        fontSize: 17,
        fontWeight: '700',
        lineHeight: 23,
        color: "#4E4540"
    },
    bodyText: {
        marginTop: 15,
        fontFamily: 'montserrat',
        fontSize: 15,
        fontWeight: '400',
        lineHeight: 20,
        color: "#000000",

    },
    dateContainer: {
        marginTop: 15,
        flexDirection: "row",
        width: 234,
        height: 48,
    },
    locationContainer: {
        marginTop: 10,
        flexDirection: "row",
        width: 168,
        height: 48,
    },
    miniImage: {
        width: 48,
        height: 48,
        borderRadius: 6,
    },
    miniBox: {
        marginLeft: 15,
        width: 172,
        height: 42,
    },
    miniText1: {
        fontSize: 16,
        fontWeight: "500",
        fontFamily: 'montserrat',
        lineHeight: 19.5,
        color: "#120D26",
    },
    miniText2: {
        fontSize: 12,
        lineHeight: 20,
        fontFamily: 'montserrat',
        fontWeight: "400",
        color: "#4E540"
    },

});