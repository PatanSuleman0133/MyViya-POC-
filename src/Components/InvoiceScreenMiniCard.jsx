import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const InvoiceScreenMiniCard = ({accountType,amount}) => {
    return (
        <View testID='mini-card' style={styles.box}>
            <View style={styles.miniBox}>
                <Text style={styles.text}>Account Type</Text>
                <Text style={[styles.text,{fontWeight:"700"}]}>{accountType}</Text>
            </View>
            <View style={styles.miniBox}>
                <Text style={styles.text}>Amount Paid</Text>
                <Text style={[styles.text,{fontWeight:"700"}]}>{amount}</Text>
            </View>
        </View>
    );
};

export default InvoiceScreenMiniCard;

const styles = StyleSheet.create({
    box:{
        marginTop:10,
        width: 340,
        height:65,
        borderColor:"#F4F4F4",
        borderBottomWidth:2,
    },
    miniBox:{
        marginBottom:10,
        flexDirection:"row",
        justifyContent:"space-between",
        width: 340,
    },
    text:{
        fontFamily:"montserrat",
        fontWeight:"400",
        fontSize:14,
        lineHeight:17,
        color:"#4E4540",
    }

});