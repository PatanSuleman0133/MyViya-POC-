import { StyleSheet,  View } from 'react-native'
import React, { useState } from 'react'
import Popup from '../RegisterScreens/RegisterSuccess';
import Card from '../../Components/DeleteScreencard';


const DeleteAccount = ({ navigation }) => {
  const [popUp, setPopup] = useState(false);
  return (
    <View testID='delete-account' style={styles.container}>
      <Card onPress={()=>setPopup(!popUp)}/>
      {popUp &&
        <View style={styles.successContainer}>
          <Popup text={'Your Account successfully deleted!'} onPress={() => navigation.navigate('Main')} />
        </View>
      }
    </View>
  )
}

export default DeleteAccount

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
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