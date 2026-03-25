import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

const MenuScreenBillCard = ({ title, cost, services, btnText, onPress }) => {
    return (
        <View testID='menuscreen-Billcard' style={styles.billCard}>
            <View>
                <Text style={styles.text}>{title}</Text>
                <Text style={styles.cost}>{cost}</Text>
                <Text style={styles.text2}>{services}</Text>
            </View>
            <TouchableOpacity style={styles.button} onPress={onPress}>
                <Text style={styles.buttonText}>{btnText}</Text>
            </TouchableOpacity>
        </View>
    );
};

export default MenuScreenBillCard;

const styles = StyleSheet.create({
    billCard: {
        width: 337,
        height: 67,
        flexDirection: "row",
        justifyContent: "space-between",
        backgroundColor: "#F4F4F4",
    },
    text: {
        fontFamily: 'montserrat',
        fontSize: 12,
        lineHeight: 14.63,
        fontWeight: "700",
        color: "#0098BA",
    },
    cost: {
        fontSize: 27,
        color: "#000000",
        fontWeight: "700",
        fontFamily: "montserrat",
    },
    text2: {
        fontFamily: 'montserrat',
        fontSize: 10,
        color: "#4E4540",
        lineHeight: 12.19,
        fontWeight: "500",
    },
    button: {
        width: 120,
        height: 48,
        backgroundColor: '#F36F21',
        alignSelf: 'center',
        borderRadius: 6,
        marginRight: 10,
        alignItems: "center",
        justifyContent: 'center',
    },
    buttonText: {
        color: "#FFFFFF",
        fontSize: 16,
        lineHeight: 19.5,
        fontFamily: "montserrat",
        fontWeight: '700',

    },

});