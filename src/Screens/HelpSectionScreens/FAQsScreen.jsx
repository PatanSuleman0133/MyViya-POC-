import { StyleSheet, View } from 'react-native'
import React from 'react'
import Card from '../../Components/HelpSectionCard';
import { Support, TV, Gin, Bill, Internet } from '../../Assets/ImagesURLS';

const FAQsScreen = () => {
    return (
        <View testID='faqs-screen' style={styles.container}>
            <View style={styles.boxCard}>
                <View style={styles.cardHolder}>
                    <Card image={TV} title={"TV FAQ's"} />
                    <Card image={Support} title={"Mobile FAQs"} />
                </View>
                <View style={styles.cardHolder}>
                    <Card image={Internet} title={"Internet FAQ's"} />
                    <Card image={Bill} title={"Billing FAQ's"} />
                </View>
                <View style={styles.cardHolder}>
                    <Card image={Gin} title={"1 Gig FAQ's"} />
                </View>
            </View>
        </View>
    );
};

export default FAQsScreen;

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