import { StyleSheet, View } from 'react-native'
import React, { useEffect } from 'react'
import { fetchLiveEventDataRequest } from '../../Saga/Actions';
import { useDispatch, useSelector } from 'react-redux';
import DetailsCard from '../../Components/EventDetailsCard';
import { LiveImage } from '../../Assets/ImagesURLS';
import { Date, Address } from '../../Assets/ImagesURLS';
import Loading from '../../Components/Loading';

const LiveEventDetails = () => {
  const dispatch = useDispatch();
  const { liveEventdata: data, loading } = useSelector((state) => state.LiveEventData);
  useEffect(() => {
    dispatch(fetchLiveEventDataRequest());
  }, []);
  if (loading) {
    return (
      <Loading/>
    );
  }
  return (
    <View testID='live-event-details' style={styles.container}>
      <DetailsCard image={LiveImage} title={data?.title} dateImage={Date} addressImage={Address}
        btnName={'Watch Now'} body={data?.body} day={data?.date?.day} time={data?.date?.time}
        place={data?.address?.place} area={data?.address?.area} />
    </View>
  );
};

export default LiveEventDetails

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});