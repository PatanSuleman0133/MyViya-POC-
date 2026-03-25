import { StyleSheet, View } from 'react-native'
import React, { useCallback } from 'react'
import { useFocusEffect } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPlanDataRequest } from '../../Saga/Actions';
import LoggedCard from '../../Components/LoggedAsCard';
import { GMSWireless } from '../../Assets/ImagesURLS';
import Card from '../../Components/MyPlanScreenCard';
import Loading from '../../Components/Loading';

const MyPlanScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { plandata: data, loading } = useSelector((state) => state.PlanData);
  useFocusEffect(
    useCallback(() => {
      dispatch(fetchPlanDataRequest());
    }, [])
  );
  if (loading) {
    return (
      <Loading/>
    );
  }
  return (
    <View testID='myplan-screen' style={styles.container}>
      <LoggedCard customerNumber={data?.customerNumber} />
      <View style={styles.box}>
        <Card image={GMSWireless}
          heading={data.service} text={data?.accountNumber} onPress={() => navigation.navigate('MyPlan2',{details:data})} />
      </View>
    </View>
  );
};
export default MyPlanScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  box: {
    marginTop: 25,
    padding: 5,
    alignSelf: "center",
  },
});