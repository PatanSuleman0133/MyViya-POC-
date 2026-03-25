import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Close } from '../Assets/ImagesURLS';
import MiniCard from './StoreLocationMiniCard';
import Buttons from './StoreLocationButton';

const StoreLocationScreenAddressCard = ({ onPress }) => {
    return (
        <View testID='store-location-search-card' style={styles.changeCard}>
            <TouchableOpacity onPress={onPress} style={styles.image}>
                <Image testID='addresscard-image' source={Close} />
            </TouchableOpacity>
            <View style={styles.container}>
                <MiniCard />
            </View>
            <View style={styles.container}>
                <Text style={styles.text}>Address</Text>
                <Text style={styles.text2}>Tutu Park, 4611 Tutu Park #200</Text>
            </View>
            <View style={{ marginTop: 10 }}>
                <Buttons name={'Navigate me'} text={'(2min walk)'} />
            </View>
        </View>
    )
}

export default StoreLocationScreenAddressCard;

const styles = StyleSheet.create({
    changeCard: {
        top: '60%',
        position: "absolute",
        width: 374,
        height: 203,
        borderRadius: 14,
        backgroundColor: "#FFFFFF",
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        elevation: 10,
    },
    image: {
        marginTop: 8,
        marginRight: 8,
        alignSelf: 'flex-end',
    },
    container: {
        marginLeft: 20,
    },
    text: {
        fontSize: 12,
        lineHeight: 14.4,
        color: "#949494",
        fontWeight: "325",
    },
    text2: {
        fontSize: 14,
        lineHeight: 16.8,
        fontWeight: "325",
        color: "#000000",
    },

})