import { ScrollView, StyleSheet, View } from 'react-native'
import React, { useState } from 'react'
import { InvoiceLogo } from '../../Assets/ImagesURLS'
import ProfileCard from '../../Components/ChangeScreenCard';
import Textcard from '../../Components/PaymentScreenTextCard';
import Buttons from '../../Components/RegisterButton';
import Popup from '../RegisterScreens/RegisterSuccess';

const ChangeAddress = ({ route, navigation }) => {
  const { data } = route.params || [];
  const [popUp, setPopup] = useState(false);
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <ProfileCard image={InvoiceLogo} contact={data?.contact} userId={data?.userId} />
        <View>
          <Textcard heading={'Address Line 1'} text={'#430 fort street'} />
          <Textcard heading={'Address Line 2'} text={' new settlement'} />
          <Textcard heading={'Address Line 3'} />
          <Textcard heading={'Address Line 4'} />
          <Textcard heading={'City'} text={'George town'} />
          <Textcard heading={'State'} text={'Guayana'} />
          <Textcard heading={'ZIP code'} text={'565678'} />
        </View>
        <View style={{ marginTop: 30, alignSelf: "center" }}>
          <Buttons name={'Change Billing address'} onPress={() => { setPopup(true) }} />
        </View>
      </ScrollView>
      {popUp &&
        <View style={styles.successContainer}>
          <Popup text={'Billing address successfully changed!'} onPress={() => navigation.goBack()} />
        </View>
      }
    </View>
  )
}

export default ChangeAddress

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
  },
  successContainer: {
    position: 'absolute',
    top: "30%",
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 10,
  },
})