import { StyleSheet, TouchableOpacity, Image, View } from 'react-native'
import React from 'react'

const HeaderLeftIcon = ({image1,image2,onPress,}) => {
    return (
        <View style={styles.imageContainer}>
            <TouchableOpacity  onPress={onPress}>
                <Image testID='image1' source={image1} style={styles.backImage} />
            </TouchableOpacity>
            <Image testID='image2' source={image2} style={styles.image} />
        </View>
    );
};

export default HeaderLeftIcon;

const styles = StyleSheet.create({
    imageContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingLeft: 15,
        justifyContent: 'flex-start',
    },
    backImage: {
        width: 18,
        height: 18,
    },
    image: {
        marginLeft: 9,
        width: 56,
        height: 22,
    },
});