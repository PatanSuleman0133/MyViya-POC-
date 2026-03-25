import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import Card from '../../Components/ChangePasswordScreenText';
import Buttons from '../../Components/RegisterButton';
import TextInput from '../../Components/RegisterText';
import Popup from '../RegisterScreens/RegisterSuccess';

const ChangePassword = ({ route, navigation }) => {
  const { data } = route.params || [];
  const [popUp, setPopup] = useState(false);

  return (
    <View style={styles.container}>
      <Card />
      <View style={styles.card}>
        <TextInput name={'User ID'} value={data?.userId} editable={false} />
        <TextInput name={'Current password'} value={data?.password} editable={false} />
        <TextInput name={'New password'} password={true} placeholder={'Enter New Password'} />
        <View style={styles.textContainer}>
          <Text style={styles.text}>Password must contain at least 6 characters, including UPPER/lower cases
            and Numbers</Text>
        </View>
        <TextInput name={'Confirm new password'} password={true} placeholder={'Confirm New Password'} />
      </View>
      <View style={styles.buttonConatiner}>
        <Buttons name={'Change password'} onPress={() => { setPopup(true) }} />
      </View>
      {popUp &&
        <View style={styles.successContainer}>
          <Popup text={'Your Password successfully changed!'} onPress={() => navigation.navigate('Login2')} />
        </View>
      }
    </View>
  )
}

export default ChangePassword

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
  },
  card: {
    marginTop: 20,
    width: 374,
    height: 447.57,
    marginBottom: 10,
    alignSelf: "center",
    marginLeft: 8,
  },

  textContainer: {
    width: 361,
    height: 34,
    marginBottom: 25,
    marginTop: 5,
  },
  text: {
    fontSize: 10,
    fontFamily: "montserrat",
    lineHeight: 17,
    fontWeight: "400",
    color: "#2D2D2D",
  },
  buttonConatiner: {
    marginTop: 20,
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