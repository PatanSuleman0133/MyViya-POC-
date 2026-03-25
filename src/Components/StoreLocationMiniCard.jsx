import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Store } from '../Assets/ImagesURLS'

const StoreLocationMiniCard = ({ near, miles,onPress,status }) => {
    return (
        <TouchableOpacity testID='storelocation-minicard' style={styles.miniCard} onPress={onPress}>
            <View style={styles.imageCard}>
                <Image source={Store} />
                {near && (
                    <Text style={styles.text}>Nearest</Text>
                )}
            </View>
            <View style={styles.textCard}>
                <Text style={styles.addressText}>ST. CROIX</Text>
                <Text style={[styles.addressText, { fontSize: 14, fontWeight: "400", lineHeight: 17.07 }]}>Telecommunications service provider</Text>
                <View style={styles.miniAddressbox}>
                    <Text style={styles.milesText}>{miles}</Text>
                    <Text style={styles.milesText}>{status}</Text>
                </View>
            </View>
        </TouchableOpacity>
    )
}

export default StoreLocationMiniCard;

const styles = StyleSheet.create({
    miniCard: {
        width: 330,
        height: 60,
        flexDirection: "row",
        alignItems:"center",
    },
    imageCard: {
        width: 48,
        height: 60,
        alignItems: "center",
        justifyContent: "center",
        alignSelf:"center",
    },
    text: {
        fontFamily: "montserrat",
        fontSize: 10,
        lineHeight: 12.19,
        fontWeight: "600",
        color: "#F36F21",
        marginTop: 4,
    },
    textCard: {
        marginLeft: 17,
        width: 262,
        height: 57,
        justifyContent:"center",
    },
    addressText: {
        fontFamily: "montserrat",
        fontSize: 16,
        fontWeight: "600",
        color: "#000000",
        lineHeight: 19.5,
        marginBottom:3,
    },
    miniAddressbox: {
        width: 108,
        height: 13,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    milesText: {
        fontFamily: "montserrat",
        fontSize: 11,
        lineHeight: 13.41,
        fontWeight: "400",
        color: "#005EAD",
    }
})