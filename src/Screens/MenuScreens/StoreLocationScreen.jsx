import { Image, StyleSheet, Animated, View } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import { Map, Navigation, Point, Search, Iam, Map2 } from '../../Assets/ImagesURLS';
import SearchCard from '../../Components/StoreLocationScreenSearchCard';
import DropCard from '../../Components/StoreLocationScreenDrop';
import AddressCard from '../../Components/StoreLocationScreenAddressCard';

const StoreLocationScreen = () => {
  const [name, setName] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [drop, setDrop] = useState(false);
  const [change, setChange] = useState(false);

  const position = useRef(new Animated.Value(500)).current;
  const cardPosition = useRef(new Animated.Value(-500)).current;
  const dropPosition = useRef(new Animated.Value(600)).current;

  const handleAction = () => {
    Animated.parallel([
      Animated.timing(position, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(cardPosition, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
    setName('Tutu Park');
    setDrop(true);
  };

  useEffect(() => {
    if (isVisible) {
      Animated.timing(dropPosition, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(dropPosition, {
        toValue: 350,
        duration: 800,
        useNativeDriver: true,
      }).start();
    }
  }, [isVisible]);


  return (
    <View style={styles.container}>
      <Image testID='store-location-map' source={change ? Map2 : Map} style={styles.map} />
      <SearchCard
        navigation={Navigation}
        search={Search}
        text={name}
        onPress={handleAction}
      />
      <Image testID='store-location-iam' source={Iam} style={styles.Iam} />

      {!change && (<>
        <Animated.Image
          testID={'store-location-point1'}
          source={Point}
          style={[
            styles.point1,
            { transform: [{ translateX: position }] },
          ]}
        />
        <Animated.Image
          testID={'store-location-point4'}
          source={Point}
          style={[
            styles.point4,
            { transform: [{ translateX: position }] },
          ]}
        />
        <Animated.Image
          testID={'store-location-point5'}
          source={Point}
          style={[
            styles.point5,
            { transform: [{ translateX: position }] },
          ]}
        />
        <Animated.Image
          testID={'store-location-point2'}
          source={Point}
          style={[
            styles.point2,
            { transform: [{ translateX: cardPosition }] },
          ]}
        />
        <Animated.Image
          testID={'store-location-point3'}
          source={Point}
          style={[
            styles.point3,
            { transform: [{ translateX: cardPosition }] },
          ]}
        />

        {drop && (
          <Animated.View
            style={[
              styles.card,
              { transform: [{ translateY: dropPosition }] },
            ]}
          >
            <DropCard
              isVisible={isVisible}
              onPress={() => setIsVisible(!isVisible)}
              onPress2={() => { setChange(!change) }}
            />
          </Animated.View>
        )}
      </>)}
      {change && (
        <AddressCard onPress={() => {
          setChange(false);
          setIsVisible(false);
        }} />
      )}
    </View>
  );
};

export default StoreLocationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  map: {
    marginTop: 20,
    width: 374,
    height: 654,
    borderRadius: 6,
  },
  Iam: {
    top: '16%',
    position: 'absolute',
    width: 112,
    height: 88,
  },
  point1: {
    width: 77,
    height: 77,
    position: 'absolute',
    top: '16%',
    right: '15%',
  },
  point2: {
    width: 77,
    height: 77,
    position: 'absolute',
    top: '25%',
    left: '10%',
  },
  point3: {
    width: 77,
    height: 77,
    position: 'absolute',
    top: '55%',
    left: '9%',
  },
  point4: {
    width: 77,
    height: 77,
    position: 'absolute',
    top: '45%',
    right: '10%',
  },
  point5: {
    width: 77,
    height: 77,
    position: 'absolute',
    top: '70%',
    right: '20%',
  },
  card: {
    width: '90%',
    position: 'absolute',
    top: '40%',
    alignItems: 'center',
  },
});
