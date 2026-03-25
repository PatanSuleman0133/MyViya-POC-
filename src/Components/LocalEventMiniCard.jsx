import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'

const LocalEventMiniCard = ({ image, text }) => {
    return (
        <View style={styles.miniBox}>
            <Image testID='image' source={image} style={styles.miniImage} />
            <Text style={styles.miniText}>{text}</Text>
        </View>
    );
};
export default LocalEventMiniCard;

const styles = StyleSheet.create({
    miniBox: {
        marginTop: 5,
        flexDirection: 'row',
        width: 246,
        height: 20,
    },
    miniImage: {
        marginTop: 2,
        width: 16,
        height: 16,
        backgroundColor: '#FFFFFF',
    },
    miniText: {
        marginLeft: 5,
        marginBottom: 3,
        fontFamily: "montserrat",
        fontWeight: '400',
        fontSize: 12,
        lineHeight: 20,
        color: "#4E4540",
    },

});