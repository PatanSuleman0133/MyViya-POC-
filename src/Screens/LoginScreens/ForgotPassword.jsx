import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import Texts from '../../Components/RegisterText';
import Buttons from '../../Components/RegisterButton';
import { Mail } from '../../Assets/ImagesURLS';
import Popup from '../../Components/ForgetPasswordPop';


const ForgotPassword = ({ navigation }) => {
    const [userId, setUserId] = useState('');
    const [userIdError, setUserIdError] = useState(false);
    const [showPopUp, setShowpopUp] = useState(false);


    const handleAction = () => {
        let hasError = false;
        if (userId.trim() === '' || !isNaN(parseInt(userId))) {
            hasError = true;
            setUserIdError(true);
        }
        if (!hasError) {
            setShowpopUp((prevState) => !prevState);
        }
    };
    return (
        <View style={styles.container}>
            <Text style={styles.Heading}>Forgot Your Password?</Text>
            <View style={styles.TextContainer}>
                <Text style={styles.text}>Enter your registered User ID below to receive password reset instructions</Text>
            </View>
            <View style={styles.TextBox}>
                <Texts
                    value={userId}
                    onChangeText={(text) => {
                        setUserId(text);
                        setUserIdError(false);
                    }}
                    errorColor={userIdError}
                    name={'User ID'}
                    placeholder={"Enter User ID"} />
            </View>
            <View style={styles.buttonContainer}>
                <Buttons name={'Reset Password'} onPress={handleAction} />
            </View>
            {showPopUp &&
                <Popup btnName={'Okay'} onPress={() => navigation.navigate('Login2')} image={Mail}
                    message={'A email has been sent to your email ID Please check and follow the instructions to reset your password'} />
            }
        </View>
    );
};

export default ForgotPassword;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
    },
    Heading: {
        alignSelf: 'center',
        marginTop: 40,
        fontWeight: '700',
        fontSize: 21,
        color: "#4E450",
        lineHeight: 25.6,
    },
    TextContainer: {
        marginTop: 10,
        paddingTop: 10,
        alignSelf: 'center',
        alignItems: 'center',
        width: 309,
        height: 50,
    },
    text: {
        fontWeight: '400',
        fontSize: 15,
        lineHeight: 17,
        alignItems: 'center',
        textAlign: 'center',
        color: "#7F7770"
    },
    TextBox: {
        marginTop: 20,
    },
    buttonContainer: {
        justifyContent: 'center',
        marginTop: 380,
    },

});