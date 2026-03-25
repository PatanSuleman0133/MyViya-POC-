import React from 'react';
import { Text, Image, View } from 'react-native';

const TabBarText = ({ focused, label }) => {
    return (
        <View testID='tabBar-test' style={{ alignItems: 'center', justifyContent: 'center' }}>
            <Text
                testID='tabbar-card'
                style={{
                    fontSize: 13,
                    fontFamily:"montserrat",
                    fontWeight: '600',
                    lineHeight: 14.63,
                    textAlign: 'center',
                    color: focused ? '#F36F21' : '#7F7770',
                }}
            >
                {label}
            </Text>
        </View>
    );
};

export default TabBarText;
