import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useCallback } from 'react'
import { useFocusEffect } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyAccountDataRequest } from '../../Saga/Actions';
import { Triangle, GMSWireless, Wifi, CableTv } from '../../Assets/ImagesURLS';
import DropCard from '../../Components/MyAccountScreenDropCard';
import Card from '../../Components/MyAccountScreenCard';
import LoggedCard from '../../Components/LoggedAsCard'
import Loading from '../../Components/Loading';

const MyAccountScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { myaccountdata: data, loading } = useSelector((state) => state.MyAccountData);
  useFocusEffect(
    useCallback(() => {
      dispatch(fetchMyAccountDataRequest());
    }, [])
  );
  if (loading) {
    return (
      <Loading/>
    );
  }

  return (
    <View testID='myaccount-screen' style={styles.container}>
      <LoggedCard customerNumber={data?.customerNumber} />
      <DropCard logo={Triangle} text={data?.accountNumber} options={[data?.accountNumber,data?.accountNumber]} />
      <View style={styles.textContainer}>
        <Text style={styles.text}>Accounts on selected statement</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Home')}>
          <Text style={[styles.text, { color: "#F36F21", lineHeight: 17.7, marginRight: 10, }]}>VIEW</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.box}>
        <Card image={GMSWireless} heading={data?.accountType1} text={data?.accountNumber} />
        <Card image={CableTv} heading={data?.accountType2} text={data?.accountNumber} />
        <Card image={Wifi} heading={data?.accountType3} text={data?.accountNumber} />
      </View>
    </View>
  );
};

export default MyAccountScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  textContainer: {
    flexDirection: "row",
    justifyContent: 'space-between',
    marginTop: 30,
    alignItems: "center",
    height: 30,
    width: 374,
    alignSelf: 'center',
  },
  text: {
    fontFamily: "montserrat",
    fontSize: 14,
    lineHeight: 17,
    fontWeight: '700',
    color: "#7F7770"
  },
  box: {
    marginTop: 15,
    width: 382,
    height: 318,
    alignSelf: "center",
  },

});