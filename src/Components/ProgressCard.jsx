import { StyleSheet, Text, View,Image } from 'react-native'
import React from 'react'

const ProgressCard = ({text,image}) => {
    return (
        <View testID='progress-card' style={styles.card}>
            <Image testID='progresscard-image' source={image} style={styles.image} />
            <Text style={styles.text}>{text}</Text>
        </View>
    )
}

export default ProgressCard

const styles = StyleSheet.create({
    card: {
        alignItems: "center",
        width: 370,
        padding: 10,
        height: 370,
      },
      text: {
        marginTop: 30,
        color: '#979797',
        fontWeight: "700",
        fontSize: 21,
        lineHeight: 21,
      }
})