import { StyleSheet, View} from 'react-native'
import { useDispatch, useSelector } from 'react-redux';
import { fetchLiveEventDataRequest } from '../../Saga/Actions';
import React, { useEffect } from 'react'
import { LiveEventImage } from '../../Assets/ImagesURLS';
import Card from '../../Components/EventBigCard';
import Loading from '../../Components/Loading';


const LiveEvents = ({ navigation }) => {
  const dispatch = useDispatch();
  const { liveEventdata: LiveEventData, loading } = useSelector((state) => state.LiveEventData);
  const data = LiveEventData;
  useEffect(() => {
    dispatch(fetchLiveEventDataRequest());
  }, []);
  if (loading) {
    return (
      <Loading/>
    );
  }
  return (
    <View testID='liveevents-screen' style={styles.container}>
      <Card image={LiveEventImage} title={data?.card?.title} date={data?.card?.date}
        location={data?.card?.location} onPress={() => navigation.navigate('LiveEventDetails')} />
    </View>
  );
};

export default LiveEvents;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#FFFFF',
  },
});