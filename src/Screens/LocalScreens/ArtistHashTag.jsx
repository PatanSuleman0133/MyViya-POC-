import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ReelCard from '../../Components/ArtistDetailsReelCard';
import { Reel } from '../../Assets/ImagesURLS';


const ArtistHashTag = ({ navigation }) => {
  return (
    <View testID='hash-tag' style={styles.container}>
      <View style={styles.box}>
        <View style={styles.textBox}>
          <Text style={styles.text1}>Results of</Text>
          <Text style={styles.text2}>#DJ</Text>
        </View>
        <ScrollView style={styles.cardBox} showsVerticalScrollIndicator={false}>
          <ReelCard image={Reel} onPress={() => navigation.navigate('ReelScreen')} />
          <ReelCard image={Reel} onPress={() => navigation.navigate('ReelScreen')} />
          <ReelCard image={Reel} onPress={() => navigation.navigate('ReelScreen')} />
          <ReelCard image={Reel} onPress={() => navigation.navigate('ReelScreen')} />
          <ReelCard image={Reel} onPress={() => navigation.navigate('ReelScreen')} />
          <ReelCard image={Reel} onPress={() => navigation.navigate('ReelScreen')} />
        </ScrollView>
      </View>

    </View>
  );
};

export default ArtistHashTag;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  box: {
    marginTop: 20,
    width: 375,
    height: 679,
    alignSelf: "center",
  },
  textBox: {
    width: 120,
    height: 27,
    flexDirection: "row",
  },
  text2: {
    marginLeft: 10,
    marginTop: 2,
    fontWeight: "700",
    fontFamily: "montserrat",
    fontSize: 16,
    lineHeight: 26.58,
    color: "#000000",
  },
  text1: {
    marginTop: 2,
    fontFamily: "montserrat",
    color: "#000000",
    fontSize: 14,
    lineHeight: 23.25,
    fontWeight: "500",
  },
  cardBox: {
    marginTop: 10,
    width: 375,
    height: 660,
  },

});