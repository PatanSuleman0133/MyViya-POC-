import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'

const MinisocialMediaCard = ({ image, name }) => {
    return (
        <View style={styles.miniBox}>
            <Image testID='card-image' source={image} style={styles.miniImage} />
            <Text style={styles.miniText}>{name}</Text>
        </View>
    );
};

export default MinisocialMediaCard;

const styles = StyleSheet.create({
    miniBox: {
        flexDirection: "row",
    },
    miniImage: {
        marginTop: 10,
        width: 21,
        height: 21,
        backgroundColor: "#FFFFFF",
    },
    miniText: {
        marginTop: 13,
        marginLeft: 3,
        color: "#000000",
        fontFamily: "montserrat",
        fontSize: 13,
        fontWeight: '700',
        lineHeight: 14.63,
    },

});