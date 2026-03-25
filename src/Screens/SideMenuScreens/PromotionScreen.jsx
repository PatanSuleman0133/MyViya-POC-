import { StyleSheet, View } from 'react-native'
import React, { useState, useCallback } from 'react'
import { useFocusEffect } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPromotionDataRequest } from '../../Saga/Actions';
import { Triangle } from '../../Assets/ImagesURLS';
import TextCard from '../../Components/PaymentScreenTextCard';
import Card from '../../Components/PromotionScreenCard';
import Drop from '../../Components/PromotionDropDown';
import Loading from '../../Components/Loading';


const PromotionScreen = ({navigation}) => {
  const dispatch = useDispatch();
  const { promotiondata: Data, loading } = useSelector((state) => state.PromotionData);
  const [drop, setDrop] = useState(false);
  useFocusEffect(
    useCallback(() => {
      dispatch(fetchPromotionDataRequest());
      setDrop(false);
    }, [])
  );
  if (loading) {
    return (
      <Loading/>
    );
  }

  return (
    <View style={styles.container}>
      <TextCard heading={'Select Service Type'} image={Triangle}
        onPress={() => { setDrop((prevState) => !prevState) }} text={Data?.service1} />
      <Card data={Data?.allService} onPress={()=>navigation.navigate('Details',{data:Data?.details})} />
      {drop &&
        <Drop text1={Data?.service1} text2={Data?.service2} text3={Data?.service3} />
      }
    </View>
  )
}

export default PromotionScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
})