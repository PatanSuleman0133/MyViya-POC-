import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';

const MyAccountScreenDropCard = ({ logo, text, options }) => {
    const [isDropdownVisible, setDropdownVisible] = useState(false);
    const [selectedOption, setSelectedOption] = useState(text);

    const handleOptionSelect = (option) => {
        setSelectedOption(option);
        setDropdownVisible(false);
    };

    return (
        <View testID='myaccountscreen-drop' style={styles.card}>
            <Text style={styles.cardText}>Switch your account statement</Text>
            <TouchableOpacity
                style={styles.dropDown}
                onPress={() => setDropdownVisible(!isDropdownVisible)}
            >
                <Text style={styles.dropText}>{selectedOption}</Text>
                <Image testID='myaccountscreen-logo' source={logo} style={styles.dropLogo} />
            </TouchableOpacity>

            {isDropdownVisible && (
                <View style={styles.dropdownOptions}>
                    {options.map((option, index) => (
                        <TouchableOpacity
                            key={index}
                            style={styles.option}
                            onPress={() => handleOptionSelect(option)}
                        >
                            <Text style={styles.optionText}>{option}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            )}
        </View>
    );
};

export default MyAccountScreenDropCard;

const styles = StyleSheet.create({
    card: {
        width: 374,
        height: 83,
        alignSelf: "center",
        marginTop: 15,
        justifyContent: "space-between",
    },
    cardText: {
        fontFamily: "montserrat",
        fontSize: 14,
        lineHeight: 17,
        color: "#0098BA",
        fontWeight: "700",
    },
    dropDown: {
        width: 374,
        height: 50,
        borderWidth: 1,
        borderRadius: 6,
        borderColor: '#005EAD',
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 10,
    },
    dropText: {
        fontSize: 14,
        lineHeight: 17,
        fontWeight: '700',
        fontFamily: 'montserrat',
        color: "#7F7770",
    },
    dropLogo: {
        width: 16,
        height: 10,
    },
    dropdownOptions: {
        width: 374,
        borderWidth: 1,
        borderColor: '#005EAD',
        borderRadius: 6,
        marginTop: 5,
        backgroundColor: '#FFFFFF',
        position: 'absolute',
        zIndex: 1,
    },
    option: {
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#EAEAEA',
    },
    optionText: {
        fontSize: 14,
        lineHeight: 17,
        fontFamily: 'montserrat',
        color: "#7F7770",
    },
});
