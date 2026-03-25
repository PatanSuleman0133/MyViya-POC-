import { Alert, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { CreditCard } from '../../Assets/ImagesURLS';
import PayBillPaymentCard from '../../Components/PayBillPaymentCard';
import Buttons from '../../Components/LoginButton';

const PaymentScreen = ({route}) => {
  const {partPay}=route.params || [];
  const [clicked, setClicked] = useState(false);
  const toggleButton = () => {
    setClicked(prevState => !prevState);
  };
  return (
    <View testID='payment-screen' style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.text}>Choose payment options</Text>
        <PayBillPaymentCard image={CreditCard} text={'Credit/bebit Card'} clicked={clicked} onPress={toggleButton} />
        <View style={styles.box}>
          <Text style={styles.boxText}>Pay Total</Text>
          <Text style={[styles.boxText, { fontSize: 18, lineHeight: 19, }]}>{partPay}</Text>
        </View>
        <View style={styles.buttonContainer}>
          <Buttons name={'Pay now'} 
          onPress={()=>{
            if(clicked){
              Alert.alert('Paid Successfully');
            }else {
              Alert.alert('Please select a payment option');
            }
          }} />
        </View>
      </View>
    </View>
  );
};

export default PaymentScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  card: {
    marginTop: 40,
    width: 373,
    height: 621,
    borderRadius: 14,
    alignSelf: 'center',
    backgroundColor: '#FFFFFF',
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    // Shadow for Android
    elevation: 10,
  },
  text: {
    fontFamily: "montserrat",
    color: "#0098BA",
    fontWeight: '700',
    fontSize: 14,
    lineHeight: 17,
    marginLeft: 15,
    marginTop: 15,
  },
  box: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: "space-between",
    alignItems: 'center',
    width: 344,
    height: 40,
    alignSelf: 'center',
  },
  boxText: {
    color: "#0098BA",
    fontSize: 16,
    lineHeight: 17,
    fontWeight: '700',
    fontFamily: "montserrat",
  },
  buttonContainer: {
    marginTop: 350,
    alignSelf: "center",
    alignItems: 'center',
  }
})