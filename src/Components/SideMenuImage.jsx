import {  View,Image } from 'react-native'
import React from 'react'

const SideMenuImage = ({image}) => {
    return (
        <View testID='sidemenuimage' style={{ flexDirection: "row", marginLeft: 30, }}>
            <Image testID='sidemenu-image' source={image} style={{width:24,height:24}} />
        </View>
    );
};

export default SideMenuImage;
