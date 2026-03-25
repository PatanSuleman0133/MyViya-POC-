import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { fetchUserRequest } from '../../Saga/Actions';
import auth from '@react-native-firebase/auth';
import Texts from '../../Components/LoginText';
import Buttons from '../../Components/LoginButton';
import HeadingFrame from '../../Components/LoginHeading';
import Back from '../../Components/LoginBack';
import BannerCard from '../../Components/LoginBanner';
import { PayByPhone, Prepaid, CheckBox, Email, Password, LoginAlert, Banner, Close } from '../../Assets/ImagesURLS';

const Login = ({ navigation }) => {
  const dispatch=useDispatch();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [banner, setBanner] = useState(false);

  const handleNext = async () => {
    let hasError = false;

    if (email.trim() === '' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError(true);
      setErrorMessage('Please enter a valid email');
      hasError = true;
    } else {
      setEmailError(false);
      setErrorMessage(null);
    }

    if (password.trim() === '') {
      setPasswordError(true);
      hasError = true;
    } else {
      setPasswordError(false);
      setBanner(true); 
    }

    if (!hasError) {
      try {
        const creDentials = await auth().signInWithEmailAndPassword(email, password);
        dispatch(fetchUserRequest(email));
        navigation.navigate('Tab');
      } catch (error) {
        setErrorMessage('Invalid email or password !');
        setEmailError(true);
        setPasswordError(true);
      }
    }
  };
  return (
    <View style={styles.container}>
      <View>
        <Back onPress={() => { navigation.navigate('Main') }} />
      </View>
      <HeadingFrame />
      <View style={styles.box}>
        <View style={styles.box1}>
          <Texts
            placeholder={'Email or User ID'}
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              setEmailError(false);
            }}
            image={Email}
            errorColor={emailError} />
          <Texts
            placeholder={'Password'}
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              setPasswordError(false);
            }}
            password={true}
            image={Password}
            errorColor={passwordError} />
          {errorMessage && (
            <Text style={styles.errorMessage}>{errorMessage}</Text>
          )}
          <Buttons name={'Sign In'} onPress={handleNext} />
          <View style={styles.container2} >
            <Image testID='login-checkbox' source={CheckBox}
              style={styles.boxImage} />
            <Text style={styles.text}>Keep me logged in</Text>
            <TouchableOpacity onPress={() => { navigation.navigate('ForgotPassword') }} >
              <Text style={[styles.text, { fontSize: 15, fontWeight: '500' }]} >Forgot password?</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.box2}>
          <Image testID='login-prepaid' source={Prepaid} style={styles.PrepaidImage} />
          <Image testID='login-paybyphone' source={PayByPhone} style={styles.PayByPhone} />
          <View style={styles.container3}>
            <Text style={styles.needALogText}>Need a Login?</Text>
            <TouchableOpacity onPress={() => { navigation.navigate('Register1') }}>
              <Text style={styles.RegisterHereText}>Register HERE!</Text>
            </TouchableOpacity>
          </View>
          <Image testID='login-alert' source={LoginAlert} style={styles.AlertImage} />
        </View>
      </View>
      {banner && <BannerCard Banner={Banner}
        Close={Close} onPress1={() => setBanner(false)}
        onPress2={() => navigation.navigate('LocalContent')} />}

    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  boxImage: {
    width: 16,
    height: 16,
    marginRight: 10,
  },
  box: {
    width: 319,
    height: 522,
    marginTop: 35,
  },
  box1: {
    width: 319,
    height: 219,
  },
  box2: {
    marginTop: 35,
    width: 319,
    height: 253,
  },
  container2: {
    width: 319,
    height: 20,
    flexDirection: 'row',
  },
  container3: {
    width: 219,
    height: 25,
    flexDirection: 'row',
    alignSelf: 'center',
    marginBottom: 10,
  },
  text: {
    color: '#0098BA',
    marginRight: 46,
  },
  PrepaidImage: {
    width: 319,
    height: 50,
    marginBottom: 5,
  },
  PayByPhone: {
    width: 316,
    height: 84,
    marginBottom: 50,
  },
  AlertImage: {
    width: 261,
    height: 28,
    alignSelf: "center",
    backgroundColor: '#FFFFFF',
  },
  needALogText: {
    fontWeight: '400',
    color: '#9D9898',
    fontSize: 14,
    alignSelf: 'flex-start',
    marginRight: 5,
  },
  RegisterHereText: {
    fontSize: 14,
    fontWeight: '700',
    color: "#F36F21"
  },
  errorMessage: {
    color: "red",
    fontSize: 13,
    fontFamily: "montserrat",
    lineHeight: 17,
    fontWeight: '500',
  },

});