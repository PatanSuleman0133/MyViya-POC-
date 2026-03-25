import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'

const PaymentScreenTextCard = ({ image, text, heading, onPress }) => {
  return (
    <View testID='paymentscreen-testcard' style={styles.box}>
      <Text style={styles.text}>{heading}</Text>
      <View style={styles.textBox}>
        <Text style={styles.boxText}>{text}</Text>
        <TouchableOpacity onPress={onPress}>
          <Image testID='paymentscreentextcard-image' source={image} style={styles.image} />
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default PaymentScreenTextCard

const styles = StyleSheet.create({
  box: {
    width: 374,
    height: 83,
    alignSelf: 'center',
    marginTop: 15,
    justifyContent: "space-between"
  },
  textBox: {
    flexDirection: "row",
    width: 374,
    height: 50,
    borderWidth: 1,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "space-between",
    borderColor: "#0098BA",
    padding: 13,
  },
  text: {
    fontSize: 14,
    lineHeight: 17,
    fontWeight: "700",
    fontFamily: "montserrat",
    color: "#0098BA"
  },
  boxText: {
    fontFamily: "montserrat",
    fontSize: 14,
    lineHeight: 17,
    color: "#7F7770",
    fontWeight: "700",

  },
  image: {
    width: 16,
    height: 10,
  }
})