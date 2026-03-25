import { StyleSheet, Image, View, TouchableOpacity } from 'react-native'
import React from 'react'

const LoginBanner = ({ Banner, Close, onPress1, onPress2 }) => {
    return (
        <View style={styles.banner}>
            <TouchableOpacity onPress={onPress1}>
                <Image testID='banner1' source={Close} style={styles.BannerClose} />
            </TouchableOpacity>
            <TouchableOpacity onPress={onPress2}>
                <Image testID='banner2' source={Banner} style={styles.bannerImage} />
            </TouchableOpacity>
        </View>
    );
};
export default LoginBanner;

const styles = StyleSheet.create({
    banner: {
        flex: 1,
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        top: 0,
        left: 0,
        zIndex: 1,
    },
    BannerClose: {
        marginTop: "52%",
        marginLeft: "86%",
        width: 23,
        height: 23,
        alignSelf: "center",
        backgroundColor: "#FFFFFF",
    },
    bannerImage: {
        width: 368,
        height: 404,
        alignSelf: 'center',
    },
});