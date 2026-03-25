import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Artist1, Artist2, Artist3 } from '../../Assets/ImagesURLS';
import Card from '../../Components/LocalContentCard';

const LocalContent = ({ navigation }) => {
  return (
    <View testID='local-content' style={styles.container}>
      <View style={styles.box}>
        <View style={styles.cardBox}>
          <Card image={Artist1} color={'#0098BA'} mainText={'Stream TV2'} text={'View More'} />
          <Card image={Artist2} color={'#0098BA'} mainText={'Stream Reef TV'} text={'View More'} />
        </View>
        <View style={styles.cardBox}>
          <Card image={Artist3} color={'#F36F21'} mainText={'Local Artist'}
            text={"View More"} onPress={() => navigation.navigate('LocalArtist')} />
        </View>
      </View>
    </View>
  );
};
export default LocalContent;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  box: {
    padding: 10,
    width: 374,
    height: 623,
    alignSelf: "center",
    borderRadius: 14,
    marginTop: 40,
    backgroundColor: '#FFFFFF',
  },
  cardBox: {
    marginTop: 10,
    flexDirection: "row",
    width: 336,
    height: 214,
    alignSelf: 'center',
    justifyContent: "space-between",
  },
});