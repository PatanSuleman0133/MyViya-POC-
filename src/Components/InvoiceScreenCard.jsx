import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import HeadingCard from './InvoiceHeadingCard';
import DataCard from './InvoiceScreenDataCard';
import MiniCard from './InvoiceScreenMiniCard';

const InvoiceScreenCard = ({ image, number, date, dueDate, totalAmount, accountType1, accountType2, accountType3, amount1, amount2, amount3 }) => {
    return (
        <View style={styles.card}>
            <HeadingCard image={image} />
            <DataCard number={number} date={date} dueDate={dueDate} totalAmount={totalAmount} />
            <MiniCard accountType={accountType1} amount={amount1} />
            <MiniCard accountType={accountType2} amount={amount2} />
            <MiniCard accountType={accountType3} amount={amount3} />
            <Text style={[styles.text,{marginRight:22,}]}>The invoice amount has been paid by Credit card/Visa</Text>
            <Text style={[styles.text,{textAlign:'left'}]}>Registered Address: 79 Brickdam Stabroek, Georgetown, Guyana</Text>
        </View>
    );
};

export default InvoiceScreenCard;

const styles = StyleSheet.create({
    card: {
        alignItems: "center",
        padding:5,
        width: 370,
        height: 542,
        borderRadius: 6,
        backgroundColor: "#FFFFFF",
        // Shadow for iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        // Shadow for Android
        elevation: 10,
    },
    text:{
        fontSize:12,
        lineHeight:17,
        fontWeight:"400",
        fontFamily:"montserrat",
        marginTop:10,
        color:"#4E4540",
    },

})