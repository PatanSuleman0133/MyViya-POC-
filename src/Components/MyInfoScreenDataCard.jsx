import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const MyInfoScreenDataCard = ({userid,contact,firstName,lastName,customerNumber}) => {
    return (
        <View testID='myinfo-datacard' style={styles.dataCard}>
            <Text style={styles.userId}>{userid}</Text>
            <Text style={[styles.userId, { fontSize: 14, lineHeight: 16, fontWeight: '600', color: "#4E4540", marginTop: 5, }]}>+91 {contact}</Text>
            <View style={styles.line}></View>
            <View style={[styles.box, { flexDirection: 'row' }]}>
                <View>
                    <Text style={styles.name}>First name</Text>
                    <Text style={styles.value}>{firstName}</Text>
                </View>
                <View style={{ marginLeft: 30 }}>
                    <Text style={styles.name}>Last name</Text>
                    <Text style={styles.value}>{lastName}</Text>
                </View>
            </View>
            <View style={styles.line}></View>
            <View style={styles.box}>
                <Text style={styles.name}>Customer Number</Text>
                <Text testID='customer-number' style={styles.value}>{customerNumber}</Text>
            </View>
            <View style={styles.line}></View>
            <View style={styles.box}>
                <Text style={styles.name}>Sequence Number</Text>
                <Text testID='sequence-number' style={styles.value}>{customerNumber}</Text>
            </View>
            <View style={styles.line}></View>
        </View>
    )
}

export default MyInfoScreenDataCard

const styles = StyleSheet.create({
    dataCard: {
        width: 364,
        height: 299,
    },
    userId: {
        marginTop: 8,
        fontFamily: "montserrat",
        fontSize: 14,
        lineHeight: 17.07,
        fontWeight: "700",
        color: "#000000",
    },
    line: {
        marginTop: 10,
        marginBottom: 10,
        width: 358,
        borderWidth: 0.5,
        borderColor: "#979797",
    },
    name: {
        fontFamily: "montserrat",
        fontSize: 12,
        lineHeight: 17,
        fontWeight: '400',
        color: "#7F7770"
    },
    value: {
        marginTop: 5,
        fontFamily: "montserrat",
        fontWeight: "700",
        fontSize: 14,
        lineHeight: 17,
        color: "#4E4540",
    },
    box: {
        marginTop: 10,
        marginBottom: 10,
    }
})