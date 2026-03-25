import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

const ChangeEmailScreenDrop = ({ text1, text2, onPress1, onPress2 }) => {
  return (
    <View style={styles.drop}>
      <TouchableOpacity onPress={onPress1}>
        <Text style={styles.text}>{text1}</Text>
      </TouchableOpacity>
      <View style={styles.line}></View>
      <TouchableOpacity onPress={onPress2}>
        <Text style={styles.text}>{text2}</Text>
      </TouchableOpacity>
    </View>
  )
}

export default ChangeEmailScreenDrop;

const styles = StyleSheet.create({
  drop: {
    alignSelf: "center",
    width: 374,
    height: 103,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    alignItems: "flex-start",
    justifyContent: "center",
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    // Shadow for Android
    elevation: 10,
  },
  text: {
    fontFamily: "montserrat",
    fontSize: 14,
    lineHeight: 17,
    fontWeight: "400",
    color: "#4E4540",
    marginBottom: 6,
  },
  line: {
    marginTop: 6,
    marginBottom: 5,
    width: 334,
    height: 1,
    borderWidth: 1,
    borderColor: "#F4F4F4",
  },
})