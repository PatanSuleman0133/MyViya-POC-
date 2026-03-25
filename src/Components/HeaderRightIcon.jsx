import { StyleSheet, TouchableOpacity, Image, View } from 'react-native'
import React from 'react'

const HeaderRightIcon = ({image,onPress,}) => {
    return (
        <View style={styles.imageContainer}>
            <TouchableOpacity  onPress={onPress}>
                <Image testID='image' source={image} style={styles.backImage} />
            </TouchableOpacity>
        </View>
    );
};
export default HeaderRightIcon;

const styles = StyleSheet.create({
    imageContainer: {
        alignItems: 'center',
        marginRight:14,
    },
    backImage: {
        width: 22,
        height: 22,
        backgroundColor:"#FFFFFF",
    },
});