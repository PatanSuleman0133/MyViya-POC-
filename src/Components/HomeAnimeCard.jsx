import { StyleSheet, Text, View, Image, TouchableOpacity, Animated } from 'react-native'
import React, { useEffect } from 'react'
import { LoginNotification } from '../Assets/ImagesURLS';

const HomeAnimeCard = ({onPress}) => {
    const position = new Animated.Value(500);

    useEffect(() => {
        Animated.timing(position, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: true,
        }).start()
    }, []);


    return (
        <View testID='Home-animee' style={styles.container}>
            <Animated.View style={[styles.container3,
            { transform: [{ translateX: position }] },
            ]}>
                <Text style={styles.needALogText}>Need a Login?</Text>
                <TouchableOpacity onPress={onPress}>
                    <Text style={styles.RegisterHereText}>Register HERE!</Text>
                </TouchableOpacity>
            </Animated.View>
            <Animated.Image testID={'image'} source={LoginNotification} 
                style={[styles.NotificationImage,{transform:[{translateX:position}]}, ]} />
        </View>
    );
};

export default HomeAnimeCard;

const styles = StyleSheet.create({
    container: {
        width: 388,
        height: 480,
        backgroundColor: '#FFFFFF',
        borderRadius: 6,
        // Shadow for iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        elevation: 10,
        

    },
    NotificationImage: {
        width: 261,
        height: 28,
        alignSelf: "center"
    },
    container3: {
        marginTop: 400,
        width: 219,
        height: 25,
        flexDirection: 'row',
        alignSelf: 'center',
        marginBottom: 10,
    },
    needALogText: {
        fontWeight: '400',
        color: '#9D9898',
        fontSize: 14,
        alignSelf: 'flex-start',
        marginRight: 5,
    },
    RegisterHereText: {
        fontSize: 14,
        fontWeight: '700',
        color: "#F36F21"
    }
});