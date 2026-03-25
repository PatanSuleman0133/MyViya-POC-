import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Mylocation, Mysecurity, MyMail, Mypassword } from '../Assets/ImagesURLS'

const MyInfoScreenNavCard = ({ email, address, onPress1, onPress2, onPress3, onPress4 }) => {
    return (
        <View testID='myinfoscreen-navcard' style={styles.box}>
            <TouchableOpacity style={styles.card} onPress={onPress1}>
                <Image testID='myinfo-mail' source={MyMail} style={styles.image} />
                <View>
                    <Text style={styles.headingText}>Email ID</Text>
                    <Text style={styles.text}>{email}</Text>
                </View>
                <Text style={styles.button}>EDIT</Text>
            </TouchableOpacity>
            <View style={styles.line}></View>
            <TouchableOpacity style={styles.card2} onPress={onPress2}>
                <Image testID='myinfo-location' source={Mylocation} style={styles.image} />
                <View style={styles.miniBox}>
                    <Text style={styles.headingText}>Billing Address</Text>
                    <Text style={styles.text}>{address}</Text>
                </View>
            </TouchableOpacity>
            <View style={styles.line}></View>
            <TouchableOpacity style={styles.card3} onPress={onPress3}>
                <Image testID='myinfo-password' source={Mypassword} style={styles.image} />
                <Text style={styles.text}>Change Password</Text>
            </TouchableOpacity>
            <View style={styles.line}></View>
            <TouchableOpacity style={styles.card3} onPress={onPress4}>
                <Image testID='myinfo-security' source={Mysecurity} style={styles.image} />
                <Text style={styles.text}>Security Settings</Text>
            </TouchableOpacity>
        </View>

    )
}

export default MyInfoScreenNavCard

const styles = StyleSheet.create({
    box: {
        width: 364,
        height: 257,
    },
    image: {
        width: 24,
        height: 24,
    },
    line: {
        marginTop: 10,
        marginBottom: 10,
        width: 364,
        borderWidth: 0.5,
        borderColor: "#979797",
    },
    card: {
        alignItems: "center",
        marginBottom: 8,
        width: 364,
        height: 38,
        flexDirection: 'row',
    },
    card2: {
        marginBottom: 5,
        marginTop: 8,
        width: 364,
        height: 72,
        flexDirection: "row",
    },
    card3: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: 'flex-start',
        marginTop: 5,
        width: 364,
        height: 24,
    },
    text: {
        marginLeft: 10,
        fontFamily: "montserrat",
        fontWeight: '700',
        fontSize: 14,
        lineHeight: 17,
        color: "#4E4540",
    },
    headingText: {
        marginLeft: 10,
        fontFamily: "montserrat",
        fontWeight: "500",
        fontSize: 12,
        lineHeight: 17,
        color: "#7F7770",
    },
    button: {
        marginLeft: 140,
        fontWeight: "700",
        fontFamily: 'montserrat',
        fontSize: 12,
        lineHeight: 14.63,
        color: "#FF8300",
    },
    miniBox: {
        width: 273,
        height: 72,
    },
})