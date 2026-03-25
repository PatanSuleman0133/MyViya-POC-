import { StyleSheet, Text, View, Image, } from 'react-native'
import React from 'react'
import { Profile, ProfileBg } from '../Assets/ImagesURLS'

const SideMenuHeader = () => {
    return (
        <View testID='sidemenu-header' style={styles.imageContainer}>
            <View style={{ flexDirection: "row", marginLeft: 20, marginTop: 10, }}>
                <View style={styles.imagebox}>
                    <Image testID='menuheader-image1' source={ProfileBg} style={styles.imageBg} />
                    <Image testID='menuheader-image2' source={Profile} style={styles.image} />
                </View>
                <View style={styles.serviceContainer}>
                    <Text style={styles.serviceType}>Prepaid</Text>
                    <Text style={styles.contact}>+592 - 6501012</Text>
                </View>
            </View>
        </View>
    );
};

export default SideMenuHeader;

const styles = StyleSheet.create({
    imageContainer: {
        width: 326,
        height: 128,
        borderBottomWidth: 0.5,
        paddingTop: 24,
        paddingLeft: 16,
        paddingBottom: 24,
        borderBottomColor: '#EA638B',
        flexDirection: 'row',
    },
    imagebox: {
        width: 60,
        height: 60,
        marginRight: 10,
    },
    imageBg: {
        width: 60,
        height: 60,
    },
    image: {
        position: "absolute",
        alignSelf: "center",
        marginTop: 20,
        width: 40,
        height: 18.52,
    },
    serviceContainer: {
        width: 100,
        height: 50,
        marginLeft: 10,
    },
    serviceType: {
        marginTop: 10,
        fontSize: 15,
        lineHeight: 17.07,
        fontWeight: '700',
        color: '#000000',
        fontFamily: "montserrat",
    },
    contact: {
        fontFamily: "montserrat",
        fontSize: 13,
        fontWeight: '300',
        lineHeight: 14.63,
        color: '#000000',
        paddingTop: 5,
    },
});
