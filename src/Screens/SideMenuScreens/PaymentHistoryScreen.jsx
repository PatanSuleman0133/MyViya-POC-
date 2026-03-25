import { StyleSheet, Text, View } from 'react-native'
import React, { useCallback } from 'react'
import { useFocusEffect } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPaymentDataRequest } from '../../Saga/Actions';
import { Triangle } from '../../Assets/ImagesURLS';
import TextCard from '../../Components/PaymentScreenTextCard';
import ButtonCard from '../../Components/PaymentScreenButtonCard'
import BigCard from '../../Components/PaymentScreenBigCard';
import Loading from '../../Components/Loading';

const PaymentHistoryScreen = () => {
  const dispatch = useDispatch();
  const { paymentdata: data, loading } = useSelector((state) => state.PaymentData);

  useFocusEffect(
    useCallback(() => {
      dispatch(fetchPaymentDataRequest());
    }, [])
  );
  if (loading) {
    return (
      <Loading/>
    );
  }

  return (
    <View testID='payment-history-screen' style={styles.container}>
      <TextCard image={Triangle} text={data?.statementNumber} heading={'Select your statement'} />
      <ButtonCard image={Triangle} text1={data?.number} />
      <Text style={styles.text}>Payments</Text>
      <BigCard date={data?.date} amount={data?.amount}
        reference={data?.referenceNumber} type={data?.type} status={data?.status} />
    </View>
  );
};

export default PaymentHistoryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  text: {
    fontSize: 14,
    lineHeight: 17,
    color: "#4E4540",
    marginTop: 15,
    marginLeft: 15,
    fontWeight: "700",
  },
});