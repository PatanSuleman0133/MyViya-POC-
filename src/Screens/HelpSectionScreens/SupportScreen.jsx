import { StyleSheet, View } from 'react-native'
import React from 'react'
import Card from '../../Components/HelpSectionCard';
import {VideoPlay,TopUp ,CashPay } from '../../Assets/ImagesURLS';

const SupportScreen = () => {
    return (
        <View testID='support-screen' style={styles.container}>
            <View style={styles.boxCard}>
                <View style={styles.cardHolder}>
                    <Card image={VideoPlay} title={"How to videos"} />
                    <Card image={CashPay} title={"Ways to pay"} />
                </View>
                <View style={styles.cardHolder}>
                    <Card image={TopUp} title={"Where to topup"} />
                </View>
            </View>
        </View>
    );
};

export default SupportScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: 40,
        alignItems: "center",
    },
    boxCard: {
        width: 374,
        height: 621,
        backgroundColor: '#FFFFFF',
        borderRadius: 14,
        // Shadow for iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        // Shadow for Android
        elevation: 10,
    },
    cardHolder: {
        flexDirection: "row",

        alignSelf: "center",
        width: 330,
        justifyContent: "space-between",
        marginTop: 20,
    },

});