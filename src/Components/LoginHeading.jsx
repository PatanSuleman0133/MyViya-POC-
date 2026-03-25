import { StyleSheet,Image } from 'react-native'
import React from 'react'
import { LoginFrame } from '../Assets/ImagesURLS';

const LoginHeading = () => {
    return (
        <Image testID='head-image' source={LoginFrame}
            style={styles.image} />
    );
};

export default LoginHeading;

const styles = StyleSheet.create({
    image: {
        width: 319,
        height: 58,
        marginTop:35,
        backgroundColor:'#FFFFFF',
    },
});