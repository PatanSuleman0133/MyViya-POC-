import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const PayBillScreenTotalCard = ({ amount }) => {
    return (
        <View testID='paymillscreen-total' style={styles.totalContainer}>
            <Text style={styles.totalText}>TOTAL AMOUNT</Text>
            <Text style={styles.totalAmount}>{amount}</Text>
        </View>
    )
};

export default PayBillScreenTotalCard;

const styles = StyleSheet.create({
    totalContainer: {
        width: 374,
        height: 25,
        flexDirection: "row",
        justifyContent: 'space-between',
        alignSelf: 'center',

    },
    totalText: {
        fontFamily: 'montserrat',
        fontSize: 14,
        lineHeight: 17,
        fontWeight: '700',
        color: '#4E4540',
        alignSelf: "center",
    },
    totalAmount: {
        alignSelf: 'center',
        fontFamily: 'montserrat',
        fontSize: 21,
        color: '#000000',
        fontWeight: '700',
    }
});