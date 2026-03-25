import { StyleSheet, Image,TouchableOpacity } from 'react-native'
import React from 'react'
import { BackIcon } from '../Assets/ImagesURLS'

const LoginBack = ({onPress}) => {
    return (
        <TouchableOpacity testID='cus-button' style={styles.BackContainer} onPress={onPress}>
            <Image testID='cus-image' source={BackIcon} style={styles.BackIcon} />
        </TouchableOpacity>
    );
};

export default LoginBack

const styles = StyleSheet.create({
    BackContainer: {
        marginTop: 85,
        marginRight: 295,
      },
      BackIcon: {
        width: 16,
        height: 16,
      },
})