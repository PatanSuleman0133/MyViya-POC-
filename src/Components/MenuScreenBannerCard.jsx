import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'

const MenuScreenBannerCard = ({image,imageNav}) => {
    return (
        <View testID='menuscreen-Banner'>
            <Image testID='menuscreen-image1' source={image} style={styles.Banner} />
            <Image testID='menuscreen-image2' source={imageNav} style={styles.bannerNav} />
        </View>
    );
};

export default MenuScreenBannerCard;

const styles = StyleSheet.create({
    Banner: { 
        width: 363, 
        height: 124, 
      },
      bannerNav:{
        alignSelf:"center",
        width:45,
        height:4,
      }
});