import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const PayBillScreenPartPay = ({amount}) => {
    return (
        <View testID='paybillscreen-partpay' style={styles.partPayContainer}>
            <Text style={styles.text1}>PAY(Partpayment)</Text>
            <Text style={styles.text2}>{amount}</Text>
        </View>
    )
}

export default PayBillScreenPartPay

const styles = StyleSheet.create({
    partPayContainer: {
        marginTop: 15,
        alignSelf: 'center',
        width: 374,
        height: 25,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    text1: {
        color:"#4E4540",
        fontFamily:"montserrat",
        fontWeight:"700",
        fontSize:14,
        lineHeight:17,
        alignSelf:'center',
    },
    text2: {
        fontFamily:"monserrat",
        fontWeight:'700',
        fontSize:21,
        alignSelf:'center',
        color:'#000000',
    },

})