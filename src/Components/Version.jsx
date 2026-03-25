import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Version = () => {
  return (
    <View testID='version' style={styles.container}>
      <Text style={styles.text}>Version 2.0</Text>
    </View>
  );
};

export default Version;

const styles = StyleSheet.create({
    container:{
        width:65,
        height:15,
    },
    text:{
        fontSize:12,
        fontWeight:'400',
        lineHeight:14.63,
        color:'#FFFFFF'
    },

});