import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'

const MenuScreenMenuCard = ({ image, text ,onPress}) => {
    return (
        <View testID='menuscree-Menucard' style={styles.card}>
            <TouchableOpacity onPress={onPress}>
            <Image testID='menucardimage' source={image} style={styles.image} />
            </TouchableOpacity>
            <Text style={styles.lable}>{text}</Text>
        </View>
    );
};

export default MenuScreenMenuCard;

const styles = StyleSheet.create({
    card: {
        width: 76,
        height: 95,
        alignItems: 'center',
        alignSelf: "center"
    },
    image: {
        width: 60,
        height: 60,
    },
    lable: {
        fontFamily: "montserrat",
        fontSize: 12,
        fontWeight: "700",
        lineHeight: 13.19,
        color: "#4E4540",
        textAlign: 'center',
        marginTop: 8,
    }

});