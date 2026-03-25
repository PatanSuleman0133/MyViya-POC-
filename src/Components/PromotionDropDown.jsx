import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const PromotionDropDown = ({text1,text2,text3}) => {
    return (
        <View testID='promotion-dropdown' style={styles.drop}>
            <Text style={styles.text}>{text1}</Text>
            <View style={styles.line}></View>
            <Text style={styles.text}>{text2}</Text>
            <View style={styles.line}></View>
            <Text style={styles.text}>{text3}</Text>
        </View>
    )
}

export default PromotionDropDown

const styles = StyleSheet.create({
    drop: {
        position: "absolute",
        top: 100,
        alignSelf: "center",
        width: 374,
        height: 115,
        borderRadius: 6,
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
        fontWeight: "600",
        color: "#000000",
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