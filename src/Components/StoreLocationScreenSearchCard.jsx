import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'

const StoreLocationScreenSearchCard = ({ text, search, navigation, onPress }) => {
    return (
        <View testID='storeLocation-search' style={styles.SearchContainer}>
            <TouchableOpacity style={styles.miniBox} onPress={onPress}>
                <Text style={styles.text}>{text}</Text>
                <Image testID='search-image' source={search} style={styles.search} />
            </TouchableOpacity>
            <Image testID='nav-image' source={navigation} style={styles.navigation} />
        </View>
    )
}

export default StoreLocationScreenSearchCard;

const styles = StyleSheet.create({
    SearchContainer: {
        top: "5%",
        position: "absolute",
        width: 374,
        height: 40,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    navigation: {
        width: 42,
        height: 42,
        marginRight: 5,
    },
    search: {
        width: 20,
        height: 20,
        marginRight: 5,
    },
    miniBox: {
        marginLeft: 8,
        backgroundColor: "#FFFFFF",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        width: 300,
        height: 41,
        borderRadius: 6,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        elevation: 10,
    },
    text: {
        marginLeft: 10,
        fontSize: 14,
        lineHeight: 17.07,
        fontFamily: "montserrat",
        fontWeight: "500",
        color: "#0C0C0C",
    }
})