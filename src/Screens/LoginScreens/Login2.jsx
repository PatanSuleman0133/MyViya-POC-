import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { fetchUserRequest } from '../../Saga/Actions';
import auth from '@react-native-firebase/auth';
import Texts from '../../Components/LoginText';
import Buttons from '../../Components/LoginButton';
import HeadingFrame from '../../Components/LoginHeading';
import { CheckBox, Email, Password } from '../../Assets/ImagesURLS';

const Login2 = ({ navigation }) => {
    const dispatch=useDispatch();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [emailError, setEmailError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);
    const [errorMessage, setErrorMessage] = useState(null);

    const handleNext = async () => {
        let hasError = false;

        if (email.trim() === '' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            hasError = true;
            setEmailError(true);
            setErrorMessage('Please enter a valid email');
        } else {
            setEmailError(false);
            setErrorMessage(null);
        }

        if (password.trim() === '') {
            hasError = true;
            setPasswordError(true);
        } else {
            setPasswordError(false);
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
            <View style={styles.box}>
                <HeadingFrame />
            </View>
            <View style={styles.box2}>
                <Texts
                    value={email}
                    onChangeText={(text) => {
                        setEmail(text);
                        setEmailError(false);
                    }}
                    placeholder={'Email or User ID'}
                    image={Email}
                    errorColor={emailError} />
            </View>
            <View style={styles.box2}>
                <Texts
                    value={password}
                    onChangeText={(text) => {
                        setPassword(text);
                        setPasswordError(false);
                    }}
                    placeholder={'Password'}
                    password={true}
                    image={Password}
                    errorColor={passwordError}
                />
            </View>
            {errorMessage && (
                <Text style={styles.errorMessage}>{errorMessage}</Text>
            )}
            <View style={styles.box2}>
                <Buttons name={'Sign In'} onPress={handleNext} />
            </View>

            <View style={styles.container2} >
                <Image testID='login-checkbox' source={CheckBox}
                    style={styles.boxImage} />
                <Text style={styles.text}>Keep me logged in</Text>
                <TouchableOpacity onPress={() => { navigation.navigate('ForgotPassword') }} >
                    <Text style={[styles.text, { fontSize: 15, fontWeight: '500' }]} >Forgot password?</Text>
                </TouchableOpacity>
            </View>
            <View style={[styles.container2, { marginTop: 200, }]}>
                <Text style={styles.termText}>Terms & Conditions</Text>
                <TouchableOpacity onPress={() => { navigation.navigate('Register1') }}>
                    <Text style={styles.RegisterHereText}>New user ? Register</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default Login2;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
    },
    box: {
        marginTop: 90,
        marginBottom: 30,
    },
    box2: {
        marginTop: 40,
        flexDirection: "row",
    },
    boxImage: {
        width: 16,
        height: 16,
        marginRight: 10,
    },

    boxImage: {
        width: 16,
        height: 16,
        marginRight: 10,
    },

    container2: {
        marginTop: 10,
        width: 319,
        height: 20,
        flexDirection: 'row',
    },
    text: {
        color: '#0098BA',
        marginRight: 46,
    },
    RegisterHereText: {
        marginLeft: 62,
        fontSize: 15,
        fontWeight: '700',
        color: "#F36F21",
        lineHeight: 16.8,
    },
    termText: {
        fontFamily: 'gotham rounded',
        fontSize: 13,
        lineHeight: 14.4,
        color: '#4E4540',
        lineHeight: 14.5,
        fontWeight: "325"

    },
    errorMessage: {
        color: "red",
        fontSize: 13,
        fontFamily: "montserrat",
        lineHeight: 17,
        fontWeight: '500',
    },

});