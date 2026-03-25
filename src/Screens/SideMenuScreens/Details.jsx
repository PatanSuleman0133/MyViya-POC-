import { StyleSheet, View } from 'react-native'
import React from 'react'
import { PromoDetails } from '../../Assets/ImagesURLS';
import Card from '../../Components/DetailsScreenCard';

const DetailsScreen = ({ route }) => {
  const { data } = route.params || {};
  return (
    <View style={styles.container}>
      <Card image={PromoDetails} data={data} />
    </View>
  )
}
export default DetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
  },
})