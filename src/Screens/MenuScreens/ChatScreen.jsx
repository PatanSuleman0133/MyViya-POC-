import { StyleSheet, View } from 'react-native'
import React from 'react'
import { Pending } from '../../Assets/ImagesURLS'
import Card from '../../Components/ProgressCard';
const ChatScreen = () => {
  return (
    <View testID='chat-screen' style={styles.container}>
      <Card image={Pending} text={'Still Under Progress'} />
    </View>
  )
}

export default ChatScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: 'center',
  },
})