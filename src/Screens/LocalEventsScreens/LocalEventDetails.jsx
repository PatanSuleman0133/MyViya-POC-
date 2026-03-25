import { StyleSheet, View, ActivityIndicator } from 'react-native'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { EventImage } from '../../Assets/ImagesURLS';
import { fetchLocalEventDataRequest } from '../../Saga/Actions';

import { Date, Address } from '../../Assets/ImagesURLS';
import DetailsCard from '../../Components/EventDetailsCard';
import Loading from '../../Components/Loading';

const LocalEventDetails = () => {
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
    <View testID='Local-event-details'>
      <DetailsCard image={EventImage} title={data.title} dateImage={Date} addressImage={Address}
        body={data.body} btnName={"Click Here"} day={data.date.day} time={data.date.time}
        area={data.address.area} place={data.address.place}
      />
    </View>
  );
};

export default LocalEventDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});