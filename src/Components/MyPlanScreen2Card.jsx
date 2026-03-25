import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native'
import React from 'react'
const MyPlanScreen2Card = ({ image, text, heading }) => {
  return (
    <TouchableOpacity testID='myplanscreen2-card' style={styles.card}>
      <Image testID='myplan-screen2cardimage' source={image} style={styles.image} />
      <View style={styles.textBox}>
        <Text style={styles.text1}>{heading}</Text>
        <Text style={styles.text2}>{text}</Text>
      </View>
    </TouchableOpacity>
  )
}

export default MyPlanScreen2Card

const styles = StyleSheet.create({
  card: {
    width: 353,
    height: 68,
    marginBottom: 15,
    borderRadius: 6,
    backgroundColor: "#F4F4F4",
    flexDirection: "row",
  },
  image: {
    marginLeft: 20,
    width: 32,
    height: 32,
    alignSelf: "center",
  },
  textBox: {
    marginLeft: 20,
    alignSelf: "center",
  },
  text1: {
    color: "#0098BA",
    fontFamily: "montserrat",
    fontSize: 16,
    lineHeight: 19.5,
    fontWeight: "700",
  },
  text2: {
    fontFamily: "monserrat",
    fontWeight: "700",
    color: "#7F7770",
    fontSize: 12,
    lineHeight: 17,
  },
})