import { StyleSheet, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'

const MyplanScreen2imageCard = ({ image, text, onPress, }) => {
  return (
    <TouchableOpacity testID='myplan2screen-imagecard' style={styles.container} onPress={onPress}>
      <Image testID='myplan2screen-image' source={image} style={styles.image} />
      <Text style={styles.text}>{text}</Text>
    </TouchableOpacity>
  );
};

export default MyplanScreen2imageCard;

const styles = StyleSheet.create({
  container: {
    width: 181,
    height: 150,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F4F4F4",
    borderRadius: 6,
  },
  image: {
    width: 70,
    height: 70,
  },
  text: {
    marginTop: 10,
    fontFamily: "montserrat",
    fontSize: 12,
    lineHeight: 14.63,
    fontWeight: '700',
    color: "#4E4540",
  }
});