import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'

const MyPlanScreenCard = ({ image, heading, text,onPress }) => {
    return (
        <View testID='myplan-screencard' style={styles.card}>
            <Image testID='myplanscreen-image' source={image} style={styles.image} />
            <View style={styles.textBox}>
                <Text style={styles.text1}>{heading}</Text>
                <Text style={styles.text2}>{text}</Text>
            </View>
            <TouchableOpacity style={styles.box} onPress={onPress}>
                <Text style={styles.boxText}>VIEW</Text>
            </TouchableOpacity>
        </View>
    );
};

export default MyPlanScreenCard;

const styles = StyleSheet.create({
    card: {
        width: 382,
        height: 90,
        marginBottom: 15,
        borderRadius: 6,
        backgroundColor: "#F4F4F4",
        flexDirection: "row",
    },
    image: {
        marginLeft: 20,
        width: 32,
        height: 32,
        alignSelf: "center",
    },
    textBox: {
        marginLeft: 20,
        alignSelf: "center",
    },
    text1: {
        color: "#0098BA",
        fontFamily: "montserrat",
        fontSize: 16,
        lineHeight: 19.5,
        fontWeight: "700",
    },
    text2: {
        fontFamily: "monserrat",
        fontWeight: "700",
        color: "#7F7770",
        fontSize: 12,
        lineHeight: 17,
    },
    box: {
        alignSelf: "center",
        marginLeft: 55,
    },
    boxText: {
        fontFamily: "montserrat",
        fontSize: 14,
        lineHeight: 17.7,
        fontWeight: '700',
        color: "#F36F21", 
    }

});