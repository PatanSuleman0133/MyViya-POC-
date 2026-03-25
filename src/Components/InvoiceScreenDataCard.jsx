import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const InvoiceScreenDataCard = ({number,date,dueDate,totalAmount}) => {
    return (
        <View style={styles.box}>
            <View style={styles.miniBox}>
                <Text style={styles.text}>Invoice Number:</Text>
                <Text style={[styles.text, { fontWeight: "700" }]}>{number}</Text>
            </View>
            <View style={styles.miniBox}>
                <Text style={styles.text}>Invoice Date:</Text>
                <Text style={[styles.text, { fontWeight: "700" }]}>{date}</Text>
            </View>
            <View style={styles.miniBox}>
                <Text style={styles.text}>Due Date:</Text>
                <Text style={[styles.text, { fontWeight: "700" }]}>{dueDate}</Text>
            </View>
            <View style={styles.miniBox}>
                <Text style={styles.text}>Total amount paid:</Text>
                <Text style={[styles.text, { fontWeight: "700" }]}>{totalAmount}</Text>
            </View>
        </View>
    );
};

export default InvoiceScreenDataCard;

const styles = StyleSheet.create({
    box:{
        marginTop:10,
        width: 340,
        height: 125,
        borderBottomWidth: 2,
        borderColor: "#F4F4F4",
    },
    miniBox:{
        marginTop:5,
        flexDirection:"row",
        alignItems:"center",
        marginBottom:5,
    },
    text:{
        fontFamily:"montserrat",
        fontSize:14,
        lineHeight:17,
        color:"#4E4540",
        fontWeight:"400",
    }
});