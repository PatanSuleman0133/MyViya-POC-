import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React from 'react';

const PaymentScreenButtonCard = ({ image, text1, text2 ,onPress}) => {
    return (
        <View testID='paymentscreen-buttoncard' style={styles.box}>
            {image ? (
                <View style={styles.miniBox}>
                    <Text style={styles.text}>{text1}</Text>
                    <Image testID='paymentscreem-buttonimage' source={image} style={styles.image} />
                </View>
            ) : (
                <>
                    <TouchableOpacity style={styles.miniBox2} onPress={onPress} >
                        <Text style={styles.text2}>{text1}</Text>
                    </TouchableOpacity>
                    <View style={styles.miniBox2}>
                        <Text style={styles.text2}>{text2}</Text>
                    </View>
                </>
            )}
            <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>GO</Text>
            </TouchableOpacity>
        </View>
    );
};

export default PaymentScreenButtonCard;

const styles = StyleSheet.create({
    box: {
        marginTop: 13,
        width: 374,
        height: 41,
        alignSelf: "center",
        flexDirection: "row",
        justifyContent: "space-between",
    },
    miniBox: {
        flexDirection: "row",
        borderRadius: 6,
        borderColor: '#0098BA',
        alignItems: "center",
        borderWidth: 1,
        width: 285,
        height: 41,
        padding: 10,
        justifyContent: "space-between",
    },
    text: {
        fontSize: 12,
        lineHeight: 14.63,
        fontFamily: 'montserrat',
        color: "#7F7770",
        fontWeight: "700",
    },
    image: {
        width: 16,
        height: 10,
    },
    button: {
        backgroundColor: "#0098BA",
        borderRadius: 6,
        width: 60,
        height: 41,
        alignItems: "center",
        justifyContent: "center",
    },
    buttonText: {
        color: "#FFFFFF",
        fontWeight: "700",
        fontFamily: "montserrat",
        fontSize: 16,
        lineHeight: 19.5,
    },
    miniBox2: {
        width: 130,
        height: 41,
        padding: 10,
        justifyContent: "center",
        alignItems: "center",
        borderColor: '#0098BA',
        borderWidth: 1,
        borderRadius: 6,
    },
    text2:{
        fontFamily:"montserrat",
        fontSize:12,
        lineHeight:14.63,
        fontWeight:"400",
        color:"#7F7770",
    },
});
