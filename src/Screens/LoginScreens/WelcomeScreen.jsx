import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native'
import React from 'react'
import { Welcome } from '../../Assets/ImagesURLS'


const WelcomeScreen = ({ navigation }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={() => navigation.navigate('Main')}>
      <Image testID='welcome-image' source={Welcome} style={styles.image} />
    </TouchableOpacity>
  )
}

export default WelcomeScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: '100%',
  }
});