import { StyleSheet, View} from 'react-native'
import { useDispatch, useSelector } from 'react-redux';
import { fetchTransactionDataRequest } from '../../Saga/Actions';
import React, { useCallback, useState } from 'react'
import { Triangle, BigCalender, Download } from '../../Assets/ImagesURLS';
import TextCard from '../../Components/PaymentScreenTextCard';
import ButtonCard from '../../Components/PaymentScreenButtonCard'
import { useFocusEffect } from '@react-navigation/native';
import BillCard from '../../Components/TransactionBillCard';
import BillDataCard from '../../Components/TransactionScreenBillData';
import Calender from '../../Components/TransactionScreenCalender';
import Loading from '../../Components/Loading';

const MyBillScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { transactiondata: DetailsData, loading } = useSelector((state) => state.TransactionData);

  const [startDate, setStartDate] = useState('Start Date');
  const [endDate, setEndDate] = useState('End Date');
  const [bill, setBill] = useState(true);
  const [calender, setCalender] = useState(false);
  const [billData, setBillData] = useState(false);

  useFocusEffect(
    useCallback(() => {
      dispatch(fetchTransactionDataRequest());
      setStartDate('Start Date');
      setEndDate('End Date');
      setBill(true);
      setCalender(false);
      setBillData(false);
    }, [])
  );
  if (loading) {
    return (
      <Loading/>
    );
  }
  return (
    <View style={styles.container}>
      <TextCard image={Triangle} text={DetailsData?.customerNumber} heading={'Select your statement'} />
      <ButtonCard text1={startDate} text2={endDate} onPress={() => {
        if (bill) {
          setBill(false); setCalender(true)
        }
      }} />
      {bill &&
        (
          <BillCard image={BigCalender} />
        )
      }
      {calender && (
        <Calender onPress={() => { setBillData(true); setCalender(false), setStartDate(DetailsData?.startDate), setEndDate(DetailsData?.endDate) }} />
      )}
      {billData && (
        <BillDataCard image={Download} data={DetailsData?.billsData} onPress={() => navigation.navigate('InvoiceScreen', { data: DetailsData?.invoiceData })} />
      )}

    </View>
  );
};

export default MyBillScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
});