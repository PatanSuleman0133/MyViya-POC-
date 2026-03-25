import { Image, StyleSheet, View } from 'react-native'
import React from 'react'
import { GalleryImage } from '../../Assets/ImagesURLS'

const ArtistImageScreen = () => {
  return (
    <View testID='image-screen'>
      <Image testID='artist-image' source={GalleryImage} style={styles.image} />
    </View>
  );
};

export default ArtistImageScreen;

const styles = StyleSheet.create({
  container:{
    flex:1,
  },
  image:{
    width:'100%',
    height:'100%',
  }
});

