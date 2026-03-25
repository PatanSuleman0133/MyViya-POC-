import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { registerUserRequest } from '../../Saga/Actions';
import auth from '@react-native-firebase/auth';
import TrackImage from '../../Components/TrackImage'
import Texts from '../../Components/RegisterText';
import Buttons from '../../Components/RegisterButton';
import { Track2 } from '../../Assets/ImagesURLS';

const Register2 = ({ route, navigation }) => {
    const dispatch = useDispatch();
    const { user, customerNumber, statementCode, email, secondaryEmail, contact, firstName, lastName, } = route.params || null;

    const [password, setPassword] = useState('');
    const [passwordCopy, setPasswordCopy] = useState('');

    const [errorMessage, setErrorMessage] = useState(null);
    const [userIDError, setUserIDError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);
    const [passwordCopyError, setPasswordCopyError] = useState(false);

    const handleNext = async () => {
        let hasError = false;

        if (password.trim() === '' || isNaN(parseInt(password)) || password.length < 6) {
            setPasswordError(true);
            setErrorMessage('Password Must be at least 6 digits');
            hasError = true;
        } else {
            setPasswordError(false);
        }

        if (passwordCopy.trim() === '' || password !== passwordCopy) {
            setPasswordCopyError(true);
            setErrorMessage('Confirm Password must match Password');
            hasError = true;
        } else {
            setPasswordCopyError(false);
        }

        if (!hasError) {
            try {
                const credentials = await auth().createUserWithEmailAndPassword(email, password);
                dispatch(
                    registerUserRequest(email, {
                        userId: user,
                        customerNumber: customerNumber,
                        statementCode: statementCode,
                        primaryEmail: email,
                        secondaryEmail: secondaryEmail,
                        contact: contact,
                        fName: firstName,
                        lName: lastName,
                        password: password,
                    })
                );
                navigation.navigate('Register3');
            } catch (error) {
                setErrorMessage('This Email Already Exists!');
            }
        }
    };
    return (
        <View style={styles.container}>
            <TrackImage path={Track2} />
            <View>
                <Texts
                    name={'User ID'}
                    value={user}
                    editable={false}
                    errorColor={userIDError} />
                <Texts
                    name={'New password'}
                    value={password}
                    onChangeText={(text) => {
                        setPassword(text);
                        setPasswordError(false);
                    }}
                    password={true}
                    errorColor={passwordError}
                />
                <View style={styles.msgContainer}>
                    <Text style={styles.Msg}>Password must contain at least 8 characters, 1 numeric and 1 uppercase </Text>
                </View>
                <Texts
                    name={'Confirm new password'}
                    value={passwordCopy}
                    onChangeText={(text) => {
                        setPasswordCopy(text);
                        setPasswordCopyError(false);
                    }}
                    password={true}
                    errorColor={passwordCopyError} />
            </View>
            {errorMessage && (
                <Text style={styles.errorMessage}>{errorMessage}</Text>
            )}
            <View style={styles.buttonContainer}>
                <Buttons name={'Next'} onPress={handleNext} />
            </View>
        </View>
    );
};

export default Register2

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: "#FFFFFF"
    },
    msgContainer: {
        marginBottom: 20,
        width: '110%',
        flexDirection: 'row',
    },
    Msg: {
        fontSize: 10,
        lineHeight: 17,
        fontWeight: '400',
        color: '#2D2D2D'

    },
    buttonContainer: {
        justifyContent: 'center',
        marginTop: 250,
    },
    errorMessage: {
        color: "red",
        fontSize: 13,
        fontFamily: "montserrat",
        lineHeight: 17,
        fontWeight: '500',
    },
})



