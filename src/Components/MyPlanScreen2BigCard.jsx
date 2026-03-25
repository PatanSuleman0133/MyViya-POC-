import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Card from './MyPlanScreen2Card';

const MyPlanScreen2BigCard = ({ image, heading, text,rate,description}) => {
    return (
        <View testID='myplanscree2b-card' style={styles.card}>
            <Text style={styles.cardText}>Current plan</Text>
            <View style={styles.cardBox} >
                <Card image={image} heading={heading} text={text} />
            </View>
            <View style={styles.box}>
                <Text style={styles.text}>Plan Rate</Text>
                <Text style={[styles.text2,{marginBottom:10,}]}>{rate}</Text>
                <Text style={[styles.text,{marginTop:5}]}>Plan Description</Text>
                <Text style={styles.text2}>{description}</Text>
            </View>
        </View>
    );
};

export default MyPlanScreen2BigCard;

const styles = StyleSheet.create({
    card: {
        marginTop: 20,
        width: 382,
        height: 274,
        alignSelf: "center",
        backgroundColor: "#FFFFFF",
        borderRadius: 6,
        // Shadow for iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        // Shadow for Android
        elevation: 10,
    },
    cardText: {
        marginTop: 15,
        marginLeft: 15,
        fontFamily: "montserrat",
        fontWeight: "700",
        fontSize: 14,
        lineHeight: 17,
        color: "#4E4540",
    },
    cardBox: {
        alignSelf: "center",
        marginTop: 15,
    },
    box: {
        marginLeft: 35,
        width: 234,
        height: 114,
    },
    text: {
        fontWeight: "400",
        fontFamily: "montserrat",
        fontSize: 12,
        lineHeight: 17,
        color: "#7F7770",
        marginBottom: 3
    },
    text2: {
        fontSize: 14,
        lineHeight: 17,
        fontWeight: '700',
        fontFamily: "montserrat",
        color: "#4E4540",
    },
});