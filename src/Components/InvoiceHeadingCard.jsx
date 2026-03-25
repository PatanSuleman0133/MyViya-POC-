import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'

const InvoiceHeadingCard = ({ image }) => {
    return (
        <View style={styles.box}>
            <View>
                <Text style={styles.text}>Invoice</Text>
                <Text style={[styles.text, { fontSize: 12, color: "#7F7770", fontWeight: "400" }]}>ORIGINAL</Text>
            </View>
            <Image testID='card-image' source={image} style={styles.image} />
        </View>
    );
};

export default InvoiceHeadingCard;

const styles = StyleSheet.create({
    box: {
        width: 340,
        alignItems: "center",
        flexDirection: "row",
        justifyContent: "space-between",
        height: 70,
        borderBottomWidth: 2,
        borderColor: "#F4F4F4",
    },
    image: {
        width: 51,
        height: 23.61,
        alignSelf: "center",
    },
    text: {
        fontFamily: "montserrat",
        fontSize: 14,
        lineHeight: 17,
        fontWeight: '700',
        color: "#0098BA",
    }

});