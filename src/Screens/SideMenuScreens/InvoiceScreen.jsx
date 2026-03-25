import { Alert, StyleSheet, View } from 'react-native'
import React from 'react'
import { InvoiceLogo } from '../../Assets/ImagesURLS'
import Card from '../../Components/InvoiceScreenCard'
import Buttons from '../../Components/RegisterButton'

const InvoiceScreen = ({ route }) => {
  const { data } = route.params || [];
  return (
    <View style={styles.container}>
      <Card image={InvoiceLogo} number={data?.invoiceNumber} date={data?.invoiceDate}
        dueDate={data?.dueDate} totalAmount={data?.totalAmount} accountType1={data?.accountType1}
        accountType2={data?.accountType2} accountType3={data?.accountType3} amount1={data?.amount1}
        amount2={data?.amount2} amount3={data?.amount3} />
      <View style={styles.buttonContainer}>
        <Buttons name={'Download Invoice'} onPress={() => Alert.alert('Downloaded Successfully')} />
      </View>
    </View>
  );
};

export default InvoiceScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },

  buttonContainer: {
    marginTop: 15,
  },
});