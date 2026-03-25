import { StyleSheet, View } from 'react-native'
import React from 'react'
import { useSelector } from 'react-redux';
import DataCard from '../../Components/MyInfoScreenDataCard';
import NavCard from '../../Components/MyInfoScreenNavCard';

const MyInfoScreen = ({ navigation }) => {
  const { user: data } = useSelector((state) => state.UserData);
  return (
    <View testID='myinfo-screen' style={styles.container}>
      <View style={styles.card}>
        <DataCard userid={data?.userId} contact={data?.contact} firstName={data?.fName}
          lastName={data?.lName} customerNumber={data?.customerNumber} />
        <NavCard email={data?.primaryEmail}
          onPress1={() => navigation.navigate('ChangeEmail', { data: data })}
          onPress2={() => navigation.navigate('ChangeAddress', { data: data })}
          onPress3={() => navigation.navigate('ChangePassword', { data: data })}
          onPress4={() => navigation.navigate('SecuritySettings')}
          address={'#430 fort street,new settlement, george town, Guayana'} />
      </View>
    </View>
  )
}
export default MyInfoScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  card: {
    marginTop: 20,
    width: 364,
    height: 580,
    justifyContent: "space-between",
    alignSelf: "center",
  },
})