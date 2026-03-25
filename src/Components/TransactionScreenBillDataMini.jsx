import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

const TransactionScreenBillDataMini = ({ image, month, amount, duedate ,onPress}) => {
    return (
        <TouchableOpacity testID='transaction-mini-card' style={styles.miniCard} onPress={onPress}>
            <View style={styles.box}>
                <Text style={styles.heading}>Month</Text>
                <Text style={[styles.heading, { fontWeight: "700", color: "#4E4540" }]}>{month}</Text>
            </View>
            <View style={styles.box}>
                <Text style={styles.heading}>Amount</Text>
                <Text style={[styles.heading, { fontWeight: "700", color: "#4E4540" }]}>{amount}</Text>
            </View>
            <View style={styles.box}>
                <Text style={styles.heading}>Due Date</Text>
                <Text style={[styles.heading, { fontWeight: "700", color: "#4E4540" }]}>{duedate}</Text>
            </View>
            <Image testID='mini-data-image' source={image} />
        </TouchableOpacity>
    );
};

export default TransactionScreenBillDataMini

const styles = StyleSheet.create({
    miniCard: {
        marginTop:5,
        width: 338,
        height: 38,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        alignSelf: "center",
        padding:5,
    },
    heading: {
        fontFamily: "montserrat",
        fontSize: 12,
        fontWeight: "400",
        lineHeight: 17,
        color: "#7F7770",
        marginBottom:3,
    },
    box:{
        width:100,
    }
});