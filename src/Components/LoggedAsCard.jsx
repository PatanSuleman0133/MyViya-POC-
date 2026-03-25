import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const LoggedAsCard = ({ customerNumber }) => {
  return (
    <View testID='logged-card' style={{ padding: 10 }}>
      <Text style={styles.logText}>Logged in as</Text>
      <Text style={styles.customerNumberText}>Customer number:{customerNumber}</Text>
    </View>
  );
};

export default LoggedAsCard;

const styles = StyleSheet.create({
  logText: {
    fontFamily: 'montserrat',
    fontWeight: '400',
    fontSize: 14,
    lineHeight: 17,
    color: "#7F7770",
    marginTop: 15,
    marginLeft: 15,
  },
  customerNumberText: {
    marginTop: 15,
    marginLeft: 15,
    color: "#4E4540",
    fontFamily: 'montserrat',
    fontSize: 14,
    lineHeight: 17,
    fontWeight: "700",
  },
});