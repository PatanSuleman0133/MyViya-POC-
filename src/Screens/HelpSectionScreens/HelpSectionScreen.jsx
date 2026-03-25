import { StyleSheet, View } from 'react-native'
import React from 'react'
import Card from '../../Components/HelpSectionCard';
import { Paper, Support, Signup, Store, PhoneBook } from '../../Assets/ImagesURLS';

const HelpSectionScreen = ({ navigation }) => {
  return (
    <View testID='helpsection-screen' style={styles.container}>
      <View style={styles.boxCard}>
        <View style={styles.cardHolder}>
          <Card image={Signup} title={'Sign Up'} />
          <Card image={Paper} title={"FAQ's"} onPress={()=>navigation.navigate('FAQsScreen')} />
        </View>
        <View style={styles.cardHolder}>
          <Card image={Support} title={'Support Tutorials'} onPress={()=>navigation.navigate('SupportScreen')} />
          <Card image={Store} title={"Store Location"} />
        </View>
        <View style={styles.cardHolder}>
          <Card image={Paper} title={'Knowledge center'} />
          <Card image={PhoneBook} title={"Phone Book"} onPress={()=>navigation.navigate('PhoneBookScreen')}/>
        </View>
      </View>
    </View>
  );
};

export default HelpSectionScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 40,
    alignItems: "center",
  },
  boxCard: {
    width: 374,
    height: 621,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    // Shadow for Android
    elevation: 10,
  },
  cardHolder: {
    flexDirection: "row",

    alignSelf: "center",
    width: 330,
    justifyContent: "space-between",
    marginTop: 20,
  },

});