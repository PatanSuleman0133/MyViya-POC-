import { StyleSheet, View } from 'react-native'
import React from 'react'
import { FaceId, PushNotification } from '../../Assets/ImagesURLS'
import Card from '../../Components/SecurityScreenCard';

const SecuritySettings = () => {

  return (
    <View testID='security-screen' style={styles.container}>
      <View style={styles.card}>
        <Card heading={'Face unlock & Biometircs'} image={FaceId} text={'Enable or disable finger pirnt, face ID'} />
        <View style={styles.line}></View>
        <Card heading={'Push Notifications'} image={PushNotification} text={'Enable or disable push notifications'} />
      </View>
    </View>
  )
}

export default SecuritySettings

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
  },
  card: {
    marginTop: 20,
    width: 373,
    height: 122,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 10,
  },
  line: {
    marginTop: 5,
    marginBottom: 5,
    width: 345,
    borderWidth: 0.5,
    borderColor: "#979797",
  },


})