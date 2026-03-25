import { StyleSheet, View,ActivityIndicator } from 'react-native'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { fetchLocalEventDataRequest } from '../../Saga/Actions';
import { LocalEventImage } from '../../Assets/ImagesURLS';
import Card from '../../Components/EventBigCard';
import Loading from '../../Components/Loading';

const LocalEvents = ({ navigation }) => {
  const dispatch = useDispatch();
  const { localEventdata: EventDetailsData, loading } = useSelector((state) => state.LocalEventData);
  const data = EventDetailsData;

  useEffect(() => {
    dispatch(fetchLocalEventDataRequest());
  }, []);
  if (loading) {
    return (
      <Loading/>
    );
  }
  return (
    <View testID='localevents-screen' style={styles.container}>
      <Card image={LocalEventImage} title={data?.card?.title} date={data?.card?.date}
        location={data?.card?.location} onPress={() => navigation.navigate('LocalEventDetails')} />
    </View>
  );
};

export default LocalEvents;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#FFFFF',
  },
});