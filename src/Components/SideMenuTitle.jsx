import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const SideMenuTitle = ({text}) => {
  return (
    <View testID='sidemenu-title'>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
};

export default SideMenuTitle;

const styles = StyleSheet.create({
    text:{
        fontFamily:"montesrrat",
        fontWeight:"600",
        fontSize:14,
        lineHeight:17,
        color:'#000000',
    }
});