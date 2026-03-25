import React from 'react';
import {  Image, View } from 'react-native';

const TabBarIcon = ({ focused, iconOn, iconOff }) => {
    return (
        <View testID='tabbar-icon' style={{ alignItems: 'center', justifyContent: 'center' }}>
            <Image
                testID='tabbar-iconimage'
                source={focused ? iconOn : iconOff}
                style={{ width: 24, height: 24 }}
            />
        </View>
    );
};

export default TabBarIcon;
