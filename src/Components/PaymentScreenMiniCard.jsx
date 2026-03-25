import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const PaymentScreenMiniCard = ({ date, reference, amount, type, status }) => {
    return (
        <View testID='paymentscreen-minicard' style={styles.miniCard}>
            <View style={styles.box}>
                <View style={{ marginRight: 15 }}>
                    <Text style={styles.text} >Date</Text>
                    <Text style={styles.value}>{date}</Text>
                </View>
                <View style={styles.line}></View>
                <View style={{ marginLeft: 15 }}>
                    <Text style={styles.text}>Reference</Text>
                    <Text style={styles.value}>{reference}</Text>
                </View>
            </View>
            <View style={styles.box}>
                <View style={{ marginRight: 51.3 }}>
                    <Text style={styles.text} >Amount</Text>
                    <Text style={styles.value}>{amount}</Text>
                </View>
                <View style={styles.line}></View>
                <View style={{ marginRight: 15 }}>
                    <Text style={styles.text} >Type</Text>
                    <Text style={styles.value}>{type}</Text>
                </View>
                <View style={styles.line}></View>
                <View style={{ marginRight: 15 }}>
                    <Text style={styles.text} >Status</Text>
                    <Text style={[styles.value, { color: '#B5C428' }]}>{status}</Text>
                </View>
            </View>
        </View>
    );
};
export default PaymentScreenMiniCard

const styles = StyleSheet.create({
    miniCard: {
        width: 338,
        height: 98,
        marginBottom: 15,
    },
    box: {
        width: 338,
        height: 49,
        //borderWidth: 1,
        flexDirection: "row",
        alignItems: "center",
        padding: 5,
    },
    line: {
        marginLeft: 10,
        marginRight: 10,
        width: 0.5,
        backgroundColor: "#979797",
        height: 41,
        borderWidth: 0.5,
        borderColor: "#979797",
    },
    text: {
        fontFamily: "montserrat",
        fontSize: 12,
        lineHeight: 17,
        color: "#7F7770",
        fontWeight: "400",
    },
    value: {
        fontFamily: "montserrat",
        fontSize: 14,
        fontWeight: "700",
        lineHeight: 17,
        color: "#4E4540"
    }
})