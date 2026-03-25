import { Image, StyleSheet, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Video, VideoOPtions, VideoTrack, WhiteBack } from '../../Assets/ImagesURLS'

const ReelScreen = ({ navigation }) => {
  return (
    <View testID='reel-screen' style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Image testID='back-icon' source={WhiteBack} style={styles.backImage} />
      </TouchableOpacity>
      <Image testID='video-image' source={Video} style={styles.videoImage} />
      <Image testID='video-option' source={VideoOPtions} style={styles.videoOptions} />
      <Image testID='video-track' source={VideoTrack} style={styles.track} />
    </View>
  );
};

export default ReelScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  backImage: {
    marginTop: 80,
    width: 20,
    height: 20,
    marginLeft: 20,
  },
  videoImage: {
    marginTop: '50%',
    width: '414',
    height: 234,
  },
  videoOptions: {
    marginTop: 150,
    backgroundColor: "#000000",
    alignSelf: 'flex-end',
    marginRight: 15,
  },
  track: {
    width: 414,
    height: 70,
    backgroundColor: "#020202",
  },
});