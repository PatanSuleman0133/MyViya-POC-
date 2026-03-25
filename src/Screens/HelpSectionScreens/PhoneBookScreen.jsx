import { Image, StyleSheet, View } from 'react-native'
import React from 'react'
import { PhoneBookImage, PhoneBookTrack } from '../../Assets/ImagesURLS';

const PhoneBookScreen = () => {
  return (
    <View testID='phone-book' style={styles.container}>
      <Image testID='phonebook-image' source={PhoneBookImage} style={styles.image} />
      <Image testID='phonebook-track' source={PhoneBookTrack} style={styles.track} />
    </View>
  );
};

export default PhoneBookScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    marginTop: 50,
    alignSelf: "center",
    width: 393,
    height: 511,
    backgroundColor: "#FFFFFF",
  },
  track: {
    marginTop: 70,
    width: 414,
    height: 39,
    backgroundColor: "#FFFFFF",
  }
});