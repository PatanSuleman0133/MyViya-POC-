import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const PayBillScreenCard = ({amount,contact,service}) => {
  return (
    <View testID='paybill-screencard' style={styles.card}>
        <View style={styles.cardBox1}>
          <Text style={styles.boxText} >{service}</Text>
          <Text style={styles.boxText}>{contact}</Text>
        </View>
        <View style={styles.cardBox2}>
          <Text style={styles.billAmount}>{amount}</Text>
          <Text style={styles.billText}>Bill amount</Text>
        </View>
      </View>
  );
};

export default PayBillScreenCard;

const styles = StyleSheet.create({
    card: {
        marginTop: 15,
        width: 374,
        height: 80,
        borderRadius:6,
        alignSelf: "center",
        backgroundColor: '#F4F4F4',
        flexDirection: 'row',
        justifyContent: 'space-between',
      },
      cardBox1: {
        width: 120,
        height: 40,
        alignSelf: 'center',
        marginLeft: 15,
      },
      boxText: {
        color: "#000000",
        fontFamily: 'montserrat',
        fontWeight: '700',
        fontSize: 14,
        lineHeight: 20,
      },
      cardBox2: {
        alignSelf: "center",
        alignItems:'flex-end',
        marginRight: 15,
      },
      billAmount: {
        fontFamily: 'monserrat',
        fontWeight: "700",
        fontSize: 14,
        lineHeight: 17,
      },
      billText: {
        fontWeight: '400',
        fontSize: 12,
        lineHeight: 14.63,
        fontFamily: "montserrat",
        color: "#7F7770"
      }
});