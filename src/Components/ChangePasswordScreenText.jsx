import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const ChangePasswordScreenText = () => {
    return (
        <View style={styles.textCard}>
            <Text style={styles.text}>Just change your password once for security reasons, and you will be all set to start using Viya</Text>
        </View>
    )
}

export default ChangePasswordScreenText

const styles = StyleSheet.create({
    textCard:{
        marginTop:20,
        width:374,
        height:34,
        alignItems:"flex-start",
      },
      text:{
        fontFamily:"montserrat",
        fontSize:12,
        fontWeight:"300",
        lineHeight:17,
        color:"#000000",
        textAlign:'left',
      }
})