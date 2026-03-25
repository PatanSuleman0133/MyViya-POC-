import { StyleSheet, Animated, View } from 'react-native'
import React, { useState } from 'react'
import TrackImage from '../../Components/TrackImage'
import Texts from '../../Components/RegisterText';
import Buttons from '../../Components/RegisterButton';
import SuccessMsg from './RegisterSuccess';
import { Track3 } from '../../Assets/ImagesURLS';

const Register3 = ({ navigation }) => {
  const [securityQuestion, setSecurityQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const position = new Animated.Value(1000);
  const [securityQuestionError, setSecurityQuestionError] = useState(false);
  const [anserError, setAnswerError] = useState(false);


  const HandleAction = () => {
    let hasError = false;
    if (securityQuestion.trim() === '' || !isNaN(parseInt(securityQuestion))) {
      hasError = true;
      setSecurityQuestionError(true);
    }
    if (answer.trim() === '' || !isNaN(parseInt(answer))) {
      hasError = true;
      setAnswerError(true);
    }
    if (!hasError) {
      Animated.spring(position, {
        toValue: -380,
        useNativeDriver: true,
      }).start();
    }
  };

  return (
    <View style={styles.container}>
      <TrackImage path={Track3} />
      <View testID="security-answer-container" >
        <Texts
          name={'Security question'}
          placeholder={'Enter Security Question'}
          value={securityQuestion}
          onChangeText={(text) => {
            setSecurityQuestion(text);
            setSecurityQuestionError(false);
          }}
          errorColor={securityQuestionError} />
        <Texts
          name={'Answer'}
          placeholder={'Enter Security Answer'}
          value={answer}
          onChangeText={(text) => {
            setAnswer(text);
            setAnswerError(false);
          }}
          errorColor={anserError} />
      </View>
      <View style={styles.buttonContainer}>
        <Buttons name={'Submit'} onPress={HandleAction} />
      </View>

      <Animated.View
        style={[
          styles.successContainer,
          { transform: [{ translateY: position }] },
        ]}
      >
        <SuccessMsg onPress={() => navigation.navigate('Login')} text={'You have Registered Successfully'} />
      </Animated.View>

    </View>
  )
}

export default Register3

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: "#FFFFFF",
    justifyContent: 'flex-start',
  },
  TextContainer: {
    width: '100%',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
  },
  buttonContainer: {
    justifyContent: 'center',
    marginTop: 380,
  },
  successContainer: {
    position: 'absolute',
    flex: 1,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    // Shadow for Android
    elevation: 10,
  },
})
