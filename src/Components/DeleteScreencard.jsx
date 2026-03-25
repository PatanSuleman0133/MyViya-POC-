import { StyleSheet, Text, View,Image } from 'react-native'
import React from 'react'
import { DeleteScreen } from '../Assets/ImagesURLS';
import Buttons from './RegisterButton';

const DeleteScreencard = ({onPress}) => {
    return (
        <View testID='delete-screen-card' style={styles.card}>
            <Image testID='image' source={DeleteScreen} style={styles.image} />
            <View style={styles.textContainer}>
                <Text style={styles.text}>We're sorry to hear that you want to delete your account</Text>
                <Text style={styles.text2}>Are you sure you want to proceed with deleting your MyViya account?</Text>
                <Text style={styles.text2}>Please note that onces deleted,your account can't be restored</Text>
                <Text style={styles.text}>If you wish to use our service again,you will need to create a new account.</Text>
            </View>
            <View style={styles.buttonContainer}>
                <Buttons name={'Delete'} onPress={onPress} />
            </View>
        </View>
    )
}

export default DeleteScreencard

const styles = StyleSheet.create({
    image: {
        width: 200,
        height: 280,
        alignSelf: "center",
    
      },
      card: {
        marginTop: 30,
        width: 370,
        height: 600,
        borderRadius: 14,
        backgroundColor: "#FFFFFF",
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        elevation: 10,
      },
      textContainer: {
        width: 330,
        height: 200,
        alignSelf: "center",
    
      },
      buttonContainer: {
        marginTop: 25,
        alignItems: "center",
      },
      text: {
        fontFamily: 'montserrat',
        fontSize: 17,
        lineHeight: 18,
        fontWeight: "700",
        color: "#000000",
        marginBottom: 15,
      },
      text2: {
        fontFamily: 'montserrat',
        fontSize: 14,
        lineHeight: 17,
        fontWeight: "400",
        color: "#4E4540",
        marginBottom: 15,
      },
    
})