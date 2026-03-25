import { ScrollView, StyleSheet, View, Dimensions } from 'react-native';
import React, { useState } from 'react';
import { MenuBanner, MenuBannerNav, MenuLiveEvents, MenuLocalEvents, MenuPromotions, MenuStoreLocation, MenuWatchTv } from '../../Assets/ImagesURLS';
import BannerCard from '../../Components/MenuScreenBannerCard';
import MenuCard from '../../Components/MenuScreenMenuCard';
import BillCard from '../../Components/MenuScreenBillCard';
import ScrollCard from '../../Components/MenuScreenScrollCard';

const { width } = Dimensions.get('window');
const HomeScreen = ({ navigation }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const onScroll = (event) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / width);
    setCurrentIndex(index);
  };
  return (
    <View testID='home-screen' style={styles.container}>
      <View style={styles.topHalf} >
        <ScrollView testID='scroll-view' contentContainerStyle={styles.box} horizontal={true} pagingEnabled onScroll={onScroll}>
          <ScrollCard service={'INTERNET-56295'} status={'Active'} balance={'$13.49'} />
          <ScrollCard service={'INTERNET-56295'} status={'Active'} balance={'$13.49'} />
          <ScrollCard service={'INTERNET-56295'} status={'Active'} balance={'$13.49'} />
          <ScrollCard service={'INTERNET-56295'} status={'Active'} balance={'$13.49'} />
        </ScrollView>
        <View style={styles.paginationContainer}>
          {[0, 1, 2, 3].map((_, index) => (
            <View
              key={index}
              testID={currentIndex === index ? 'dot-active' : `dot-${index}`}
              style={[
                styles.dot,
                currentIndex === index ? styles.activeDot : styles.inactiveDot,
              ]}
            />
          ))}
        </View>
      </View>
      <View style={styles.billCardContainer}>
        <BillCard title={'Total Bill'} cost={'$9,600'} services={'6 Service Accounts'} btnText={'Pay Bill'} onPress={() => navigation.navigate('PayBill2')} />
      </View>
      <View style={styles.bottomHalf}>
        <View style={styles.menuCard}>
          <MenuCard image={MenuStoreLocation} text={'Store Location'} onPress={() => navigation.navigate('StoreLocationScreen')} />
          <MenuCard image={MenuPromotions} text={'Promotions'} onPress={() => navigation.navigate('Promotions')} />
          <MenuCard image={MenuWatchTv} text={' Watch    Live TV'} onPress={() => navigation.navigate('LocalContent')} />
          <MenuCard image={MenuLocalEvents} text={'Local   Events'} onPress={() => navigation.navigate('LocalEvents')} />
          <MenuCard image={MenuLiveEvents} text={'Live    Events'} onPress={() => navigation.navigate('LiveEvents')} />
        </View>
        <View style={styles.bannerContainer}>
          <BannerCard image={MenuBanner} imageNav={MenuBannerNav} />
        </View>
      </View>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topHalf: {
    flex: 0.4,
    height: "40%",
    backgroundColor: "#FFFFFF",
  },

  bottomHalf: {
    flex: 0.6,
    height: '60%',
    backgroundColor: '#F36F21',
  },
  box: {
    height: 200,
    marginTop: 20,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    gap:33,

  },
  billCardContainer: {
    position: "absolute",
    width: 382,
    height: 90,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    top: '34%',
    backgroundColor: "#F4F4F4",
    zIndex: 1,
  },
  menuCard: {
    marginTop: 60,
    flexDirection: "row",
    height: 124,
    width: 382,
    alignSelf: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
  },
  bannerContainer: {
    marginTop: 20,
    height: 140,
    width: 382,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: 'center',
  },
  paginationContainer: {
    position: 'absolute',
    flexDirection: 'row',
    justifyContent: 'center',
    alignSelf: "center",
    top: '60%',
    width: 42,
    height: 6
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: '#FF8300',
  },
  inactiveDot: {
    backgroundColor: '#CCC7BD',
  },

});

