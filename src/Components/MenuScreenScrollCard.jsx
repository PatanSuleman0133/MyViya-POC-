import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const MenuScreenScrollCard = ({ service, status, balance }) => {
    return (
        <View testID='menuscree-Scroll' style={styles.card}>
            <View style={styles.box}>
                <Text style={styles.text}>{service}</Text>
                <View style={styles.miniBox}>
                    <Text style={styles.miniText}>{status}</Text>
                </View>
            </View>
            <View style={styles.box2}>
                <Text style={styles.text2}>Due Balance</Text>
                <Text style={styles.text3}>{balance}</Text>
            </View>
        </View>
    );
};

export default MenuScreenScrollCard;

const styles = StyleSheet.create({
    card: {
        width: 360,
        height: 156,
        alignSelf: "center",
        backgroundColor: "#ffffff",
        borderRadius: 6,
        marginRight: 10,
        
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.1,
        shadowRadius: 5,

        elevation: 1,
    },
    text: {
        fontSize: 12,
        fontFamily: "montserrat",
        fontWeight: "700",
        lineHeight: 14.63,
        color: "#0098BA",
        marginLeft: 10,
    },
    box: {
        flexDirection: 'row',

        marginTop: 8,
        height: 30,
        justifyContent: "space-between",
        alignItems: "center",
    },
    miniBox: {
        backgroundColor: '#F1F6D3',
        marginRight: 16,
        borderRadius: 6,
        width: 59,
        height: 20,
        alignItems: "center",
        justifyContent: "center",
    },
    miniText: {
        fontFamily: "montserrat",
        color: '#B5C428',
        fontWeight: "700",
        fontSize: 12,
        lineHeight: 14.63,
    },
    box2: {
        width: 105,
        height: 56,
        //borderWidth:1,
        alignSelf: "center",
        marginTop: 20,
    },
    text2: {
        color: '#4E4540',
        fontFamily: 'montserrat',
        alignSelf: 'center',
        fontWeight: '500',
        fontSize: 16,
        lineHeight: 24,
    },
    text3: {
        fontFamily: "montserrat",
        fontWeight: "700",
        fontSize: 30,
        alignSelf: "center",
        color: '#4E4540',
    },

});