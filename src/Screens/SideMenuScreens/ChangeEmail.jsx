import { StyleSheet, View } from 'react-native'
import React, { useState } from 'react'
import { InvoiceLogo, Triangle } from '../../Assets/ImagesURLS'
import ProfileCard from '../../Components/ChangeScreenCard';
import TextCard from '../../Components/PaymentScreenTextCard';
import Buttons from '../../Components/RegisterButton';
import Popup from '../RegisterScreens/RegisterSuccess';
import SelectCard from '../../Components/ChangeEmailScreenSelectCard';

const ChangeEmail = ({ route, navigation }) => {
  const { data } = route.params || [];
  const [changeEmail, setChangeemail] = useState(true);
  const [drop, setDrop] = useState(false);
  const [primary, setPrimary] = useState(false);
  const [secondary, setSecondary] = useState(false);
  const [popUp, setPopup] = useState(false);
  return (
    <View testID='change-email' style={styles.container}>
      <ProfileCard image={InvoiceLogo} contact={data?.contact} userId={data?.userId} />
      {changeEmail &&
        <SelectCard image={Triangle}
          onPress={() => { setDrop(!drop) }} drop={drop}
          onPress1={() => {
            setPrimary(true);
            setChangeemail(false);
          }}
          onPress2={() => {
            setSecondary(true);
            setChangeemail(false);

          }}
        />
      }
      {primary && (
        <View testID='primary-email'>
          <TextCard heading={'Current Primary Email'} text={data?.primaryEmail} />
          <TextCard heading={'New Primary Email'} text={'Enter new email'} />
        </View>
      )}
      {secondary && (
        <View testID='secondary-email'>
          <TextCard heading={'Current Secondary Email'} text={data?.secondaryEmail} />
          <TextCard heading={'New Secondary Email'} text={'Enter new email'} />
        </View>
      )}
      <View style={styles.buttonContainer}>
        <Buttons name={'Change Email ID'} onPress={() => {
          if (primary || secondary) {
            setPopup(true);
          }
        }} />
      </View>
      {popUp &&
        <View testID='pop-up' style={styles.successContainer}>
          <Popup text={'Email ID successfully changed!'} onPress={() => navigation.goBack()} />
        </View>
      }
    </View>
  )
}

export default ChangeEmail

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
  },
  buttonContainer: {
    position: "absolute",
    top: "80%",
    alignSelf: "center",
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