import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { fetchPayBillDataRequest } from '../../Saga/Actions';
import { useFocusEffect } from '@react-navigation/native';
import BillCard from '../../Components/PayBillScreenCard';
import TotalCard from '../../Components/PayBillScreenTotalCard';
import { PayBillLine } from '../../Assets/ImagesURLS';
import Buttons from '../../Components/RegisterButton';
import PartPayCard from '../../Components/PayBillScreenPartPay';
import Popup from '../../Components/PayBillPop';
import Loading from '../../Components/Loading';

const PayBillScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { paybilldata: data, loading } = useSelector((state) => state.PayBillData);
  const [isVisible, setIsvisible] = useState();
  const [shoPop, setShowpop] = useState();
  const [partPay, setPartpay] = useState(false);
  useFocusEffect(
    useCallback(() => {
      dispatch(fetchPayBillDataRequest());
      setIsvisible(false);
      setShowpop(false);
    }, [dispatch])
  );
  if (loading) {
    return (
      <Loading/>
    );
  }
  return (
    <View testID='paybill-screen' style={styles.container}>
      <Text style={styles.text}>Total Bill Information</Text>
      <BillCard service={data?.service1} contact={data?.contact} amount={data?.amount1} />
      <BillCard service={data?.service2} contact={data?.contact} amount={data?.amount2} />
      <BillCard service={data?.service3} contact={data?.contact} amount={data?.amount3} />
      <View style={styles.totalContainer}>
        <TotalCard amount={data?.total} />
      </View>
      <Image source={PayBillLine} style={styles.line} />
      <TouchableOpacity onPress={() => setShowpop(true)} >
        <Text style={[styles.partPaymentText, { color: partPay ? 'red' : '#F36F21' }]}>PARTPAYMENT</Text>
      </TouchableOpacity>
      {isVisible && (
        <PartPayCard amount={data?.partPay} />
      )}
      <View style={styles.buttonContainer}>
        <Buttons name={'Proceed to pay'} onPress={() => {
          if (isVisible) {
            navigation.navigate('PaymentScreen', { partPay: data?.partPay });
          } else {
            setPartpay(true);
          }
        }} />
      </View>
      {shoPop &&
        <Popup amount={data?.partPay} btnName={'Okay'} onPress={() => { setShowpop(false); setIsvisible(true); setPartpay(false) }} />
      }
    </View>
  );
};

export default PayBillScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",

  },
  text: {
    marginTop: 15,
    marginLeft: 13,
    fontFamily: "montserrat",
    fontSize: 14,
    lineHeight: 17,
    fontWeight: "700",
    color: '#0098BA',
  },
  totalContainer: {
    marginTop: 20,
  },
  line: {
    marginTop: 20,
    alignSelf: 'center',
  },
  partPaymentText: {
    marginTop: 15,
    fontFamily: 'montserrat',
    fontWeight: "700",
    marginLeft: 13,
    fontSize: 14,
    lineHeight: 17,
  },
  buttonContainer: {
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 100,
  },

});