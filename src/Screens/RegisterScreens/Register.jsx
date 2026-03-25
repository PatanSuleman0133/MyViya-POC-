import { StyleSheet, View, ScrollView } from 'react-native';
import React, { useState } from 'react';
import TrackImage from '../../Components/TrackImage';
import Texts from '../../Components/RegisterText';
import Buttons from '../../Components/RegisterButton';
import { Track1 } from '../../Assets/ImagesURLS';

const Register = ({ navigation }) => {
  const [customerNumber, setCustomerNumber] = useState('');
  const [statementCode, setStatementCode] = useState('');
  const [userID, setUserID] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [primaryEmail, setPrimaryEmail] = useState('');
  const [secondaryEmail, setSecondaryEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  const [customerNumberError, setCustomerNumberError] = useState(false);
  const [statementCodeError, setStatementCodeError] = useState(false);
  const [userIDError, setUserIDError] = useState(false);
  const [primaryEmailError, setPrimaryEmailError] = useState(false);

  const handleNext = () => {

    let hasError = false;

    if (customerNumber.trim() === '' || isNaN(parseInt(customerNumber))) {
      setCustomerNumberError(true);
      hasError = true;
    }

    if (statementCode.trim() === '' || isNaN(parseInt(statementCode))) {
      setStatementCodeError(true);
      hasError = true;
    }

    if (userID.trim() === '' || !isNaN(parseInt(userID))) {
      setUserIDError(true);
      hasError = true;
    }

    if (primaryEmail.trim() === '' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(primaryEmail)) {
      setPrimaryEmailError(true);
      hasError = true;
    }


    if (!hasError) {
      navigation.navigate('Register2', { 
        user: userID, 
        customerNumber:customerNumber,
        statementCode:statementCode,
        firstName:firstName,
        lastName:lastName,
        email: primaryEmail, 
        secondaryEmail:secondaryEmail,
        contact:phoneNumber,
      });
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <TrackImage path={Track1} />
      <View>
        <Texts
          name={'Customer number'}
          star={true}
          value={customerNumber}
          onChangeText={(text) => {
            setCustomerNumber(text);
            setCustomerNumberError(false);
          }}
          errorColor={customerNumberError}
        />
        <Texts
          name={'Statement code'}
          star={true}
          value={statementCode}
          onChangeText={(text) => {
            setStatementCode(text);
            setStatementCodeError(false);
          }}
          errorColor={statementCodeError}
        />
        <Texts
          name={'User ID'}
          star={true}
          value={userID}
          onChangeText={(text) => {
            setUserID(text);
            setUserIDError(false);
          }}
          errorColor={userIDError}
        />
        <Texts
          name={'First name'}
          value={firstName}
          onChangeText={(text) => {
            setFirstName(text);
          }}
        />
        <Texts
          name={'Last name'}
          value={lastName}
          onChangeText={(text) => {
            setLastName(text);
          }}
        />
        <Texts
          name={'Primary email'}
          star={true}
          value={primaryEmail}
          onChangeText={(text) => {
            setPrimaryEmail(text);
            setPrimaryEmailError(false);
          }}
          errorColor={primaryEmailError}
        />
        <Texts
          name={'Secondary email'}
          value={secondaryEmail}
          onChangeText={(text) => {
            setSecondaryEmail(text);
          }}
        />
        <Texts
          name={'Phone number'}
          value={phoneNumber}
          onChangeText={(text) => {
            setPhoneNumber(text);
          }}
        />
      </View>
      <Buttons name={'Next'} onPress={handleNext} />
    </ScrollView>
  );
};

export default Register;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
});

