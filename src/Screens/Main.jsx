import { Image, StyleSheet, Text, View, Animated } from 'react-native'
import React, { useEffect } from 'react'
import { AppLogo } from '../Assets/ImagesURLS';
import TermsAndHelp from '../Components/TermsAndHelp';
import Version from '../Components/Version';
import PhoneCard from '../Components/PhoneCard';
import HomeAnimeCard from '../Components/HomeAnimeCard';
import LoginFrame from '../Components/LoginFrame';
import LiveEvents from '../Components/LiveEventsCard';
import LiveTv from '../Components/LiveTvCard';
import LocalEvent from '../Components/LocalEventCard';

const Main = ({ navigation }) => {
  const position = new Animated.Value(500);
  const cardPosition = new Animated.Value(500);
  const upperCardPosition = new Animated.Value(500);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(position, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(cardPosition, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(upperCardPosition, {
        toValue: 0,
        duration: 1500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);


  return (
    <View style={styles.container}>
      <View style={styles.container1}>
        <Image testID='main-logo' source={AppLogo}
          style={styles.Logo} />
        <Text style={styles.Text} >Choose your Option</Text>
      </View>
      <View style={styles.container2}>
        <Animated.View
          style={[styles.PayCards,
          { transform: [{ translateX: cardPosition }] },
          ]}
        >
          <PhoneCard text={'Pay by Phone'} />
          <PhoneCard text={'Prepaid Top Up'} />
        </Animated.View>
        <View style={{ alignItems: 'center', marginTop: 320 }}>
          <Version />
        </View>
        <View style={{ marginTop: 5, alignItems: 'center' }}>
          <TermsAndHelp onPress={() => navigation.navigate('HelpSection')} />
        </View>
      </View>


      <Animated.View style={[styles.cardContainer,
      { transform: [{ translateX: position }] },
      ]}>
        <HomeAnimeCard onPress={() => navigation.navigate('Register1')} />
      </Animated.View>

      <Animated.View style={[styles.LiveTvContainer,
      { transform: [{ translateX: cardPosition }] },
      ]}>
        <LiveTv onPress={() => navigation.navigate('LocalContent')} />
      </Animated.View>

      <Animated.View style={[styles.LocalEventContainer,
      { transform: [{ translateX: upperCardPosition }] },
      ]}>
        <LocalEvent onPress={() => navigation.navigate('LocalEvents')} />
      </Animated.View>



      <Animated.View style={[styles.LoginFrameContainer,
      { transform: [{ translateX: upperCardPosition }] },
      ]}>
        <LoginFrame onPress={() => navigation.navigate('Login')} />
      </Animated.View>


      <Animated.View style={[styles.LiveEventContainer,
      { transform: [{ translateX: upperCardPosition }] },
      ]}>
        <LiveEvents onPress={() => navigation.navigate('LiveEvents')} />
      </Animated.View>

    </View>
  );
};

export default Main;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  container1: {
    width: '100%',
    height: '50%',
    backgroundColor: '#FFFFFF',
  },
  container2: {
    width: '100%',
    height: '50%',
    backgroundColor: '#F36F21',
  },
  Logo: {
    width: 90,
    height: 36,
    alignSelf: 'center',
    marginTop: 100,
  },
  Text: {
    marginTop: 5,
    alignSelf: 'center',
    fontSize: 14,
    fontWeight: '400',
    color: '#4E4540',
    lineHeight: 17.07,
  },
  PayCards: {
    position: 'absolute',
    alignSelf: 'center',
    width: 378,
    height: 30,
    flexDirection: 'row',
    marginTop: 280,
    justifyContent: 'space-between',
  },
  cardContainer: {
    position: "absolute",
    alignSelf: 'center',
    marginTop: '50%',
    width: 388,
    height: 480,
  },
  LoginFrameContainer: {
    position: 'absolute',
    marginTop: 430,
    marginLeft: 17,
  },
  LiveEventContainer: {
    position: 'absolute',
    marginTop: 430,
    marginLeft: 210,
    marginRight: 25,
  },
  LiveTvContainer: {
    position: 'absolute',
    marginTop: 215,
    marginLeft: 17,
  },
  LocalEventContainer: {
    position: 'absolute',
    marginTop: 215,
    marginLeft: 210,
    marginRight: 25,
  },
});