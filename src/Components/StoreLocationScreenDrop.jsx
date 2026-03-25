import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { UpArrow, DownArrow } from '../Assets/ImagesURLS'
import MiniCard from './StoreLocationMiniCard';

const StoreLocationScreenDrop = ({ isVisible,onPress,onPress2 }) => {
    return (
        <View testID='storelocation-screendrop' style={styles.card}>
            <View style={styles.box}>
                <View style={styles.miniBox}>
                    <Text style={styles.miniText}>Within 2 mile</Text>
                </View>
                <TouchableOpacity onPress={onPress}>
                <Image testID='storelocation-dropimage' source={isVisible ? DownArrow : UpArrow} style={styles.image} />
                </TouchableOpacity>
            </View>
            <View style={styles.box2}>
                <Text style={styles.text}>Stores in George town</Text>
                <Text style={[styles.text, { lineHeight: 16.8, color: '#767676', fontWeight: "352" }]}>126 results</Text>
            </View>
            <View style={styles.box3}>
                <MiniCard near={true} miles={'1 mile'} status={'Open'} onPress={onPress2} />
                <View testID='line' style={styles.line}></View>
                <MiniCard miles={'1.2 mile'} status={'Open'}/>
                <View testID='line' style={styles.line}></View>
                <MiniCard miles={'2 mile'} status={'Open'} />
            </View>
        </View>
    )
}

export default StoreLocationScreenDrop;

const styles = StyleSheet.create({
    card: {
        position: 'absolute',
        width: 414,
        height: 452,
        backgroundColor: '#FFFFFF',
        alignItems: "center",
    },
    box: {
        width: 377,
        height: 80,
        marginTop: 10,
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 30,
    },
    miniBox: {
        width: 116,
        height: 32,
        borderRadius: 6,
        borderColor: "#0098BA",
        borderWidth: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    miniText: {
        fontFamily: "montserrat",
        fontSize: 14,
        lineHeight: 16.8,
        color: "#0C0C0C",
        fontWeight: "325",
    },
    image: {
        width: 33.27,
        height: 27.77,
        marginLeft: 60,
    },
    box2: {
        marginTop: 10,
        width: 377,
        height: 17,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    box3: {
        marginTop: 27,
        width: 380,
        height: 242,
    },
    text: {
        fontFamily: "montserrat",
        alignSelf: 'center',
        fontSize: 14,
        lineHeight: 17.07,
        fontWeight: "600",
        color: "#0C0C0C",
    },
    line: {
        marginTop: 10,
        marginBottom: 10,
        width: 380,
        borderWidth: 0.5,
        borderColor: "#979797",
    },

})
