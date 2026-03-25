import { StyleSheet, Text, View ,TouchableOpacity,Image} from 'react-native'
import React from 'react'

const PayBillPaymentCard = ({image,onPress,clicked,text}) => {
    return (
        <View testID='paybill-paymentcard' style={styles.minCard}>
            <Image testID='paybill-image' source={image} style={styles.image} />
            <Text style={styles.miniText} >{text}</Text>
            <TouchableOpacity testID='paybill-button' style={styles.dot} onPress={onPress}>
                <View testID='dot' style={[styles.radio, { backgroundColor: clicked ? '#F36F21' : '#eee' }]}></View>
            </TouchableOpacity>
        </View>
    );
};

export default PayBillPaymentCard;

const styles = StyleSheet.create({
    minCard: {
        backgroundColor: '#FFFFFF',
        marginTop: 15,
        width: 344,
        height: 59,
        borderWidth: 1,
        alignSelf: 'center',
        borderRadius: 6,
        flexDirection: 'row',
        borderColor: '#AFC0D2'
    },
    image: {
        marginLeft: 15,
        width: 36,
        height: 26,
        alignSelf: 'center',
    },
    miniText: {
        marginLeft: 15,
        fontFamily: 'mmontserrat',
        fontSize: 12,
        lineHeight: 17,
        color: '#4E4540',
        alignSelf: 'center',
    },
    dot: {
        marginLeft: 135,
        borderRadius: 50,
        width: 16,
        height: 16,
        borderWidth: 1,
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center',
    },
    radio: {
        borderRadius: 50,
        width: 11,
        height: 11,
    }
});