import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import LoginButton from '../Components/LoginButton';

const PayBillPop = ({ btnName, onPress, amount }) => {
    return (
        <View testID='paybill-pop' style={styles.popUp}>
            <Text style={styles.text}>Enter partpay amount</Text>
            <Text style={styles.miniText}>Postpaid</Text>
            <Text style={styles.amount}>{amount}</Text>
            <View style={styles.boxButtonContainer}>
                <LoginButton name={btnName} onPress={onPress} />
            </View>
        </View>
    );
};

export default PayBillPop;

const styles = StyleSheet.create({
    popUp: {
        marginTop: '50%',
        position: "absolute",
        backgroundColor: "#FFFFFF",
        width: 359,
        height: 232,
        alignSelf: "center",
        borderRadius: 16,
        // Shadow for iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        // Shadow for Android
        elevation: 10,
    },
    text: {
        marginTop: 22,
        alignSelf: "center",
        color: '#0098BA',
        fontWeight: "700",
        fontSize: 14,
        lineHeight: 17,
    },
    miniText: {
        marginTop: 13,
        alignSelf: "center",
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 17,
        color: '#4E4540',
    },
    amount: {
        marginTop: 22,
        fontFamily: 'montserrat',
        fontSize: 24,
        fontWeight: "700",
        alignSelf: 'center',

    },
    boxButtonContainer: {
        marginTop: 30,
        alignSelf: 'center',
    },
})