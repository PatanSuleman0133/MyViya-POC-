import { StyleSheet, Text, View, ScrollView } from 'react-native'
import React from 'react'
import MiniCard from './PaymentScreenMiniCard'

const PaymentScreenBigCard = ({ date, reference, status, amount, type }) => {
    return (
            <View testID='paymentscreen-bigcard' style={styles.card}>
                <ScrollView contentContainerStyle={styles.box}>
                    <MiniCard date={date} reference={reference} amount={amount} type={type} status={status} />
                    <View style={styles.line}></View>
                    <MiniCard date={date} reference={reference} amount={amount} type={type} status={status} />
                    <View style={styles.line}></View>
                    <MiniCard date={date} reference={reference} amount={amount} type={type} status={status} />
                </ScrollView>
            </View>
    )
}

export default PaymentScreenBigCard

const styles = StyleSheet.create({
    card: {
        marginTop: 15,
        width: 373,
        height: 406,
        borderRadius: 6,
        alignSelf: "center",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        // Shadow for iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        // Shadow for Android
        elevation: 10,
    },
    box: {
        width: 349,
        height: 379,
        //borderWidth:1,
        marginTop: 15,
        alignItems: "center",
        justifyContent: "center",
    },

    line: {
        marginBottom: 10,
        width: 349,
        height: 1,
        borderWidth: 0.5,
        borderColor: "#7F7770",
    },
})