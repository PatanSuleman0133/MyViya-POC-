import { StyleSheet, TextInput, Image, View } from 'react-native'
import React from 'react'

const LocalArtistSearchCard = ({ image,placeholder, value, onChangeText, }) => {
    return (
        <View style={styles.searchContainer}>
            <Image testID='image' source={image} style={styles.searchImage} />
            <TextInput
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                style={styles.textInput}
            />
        </View>
    );
};

export default LocalArtistSearchCard;

const styles = StyleSheet.create({
    searchContainer: {
        width: 366,
        height: 40,
        borderWidth: 1,
        borderRadius: 6,
        borderColor: "#005EAD",
        backgroundColor: '#FFFFFF',
        flexDirection: "row",
    },
    searchImage: {
        width: 20,
        height: 20,
        marginTop: 8,
        marginLeft: 10,
        backgroundColor: '#FFFFFF',
    },
    textInput: {
        fontFamily: 'monserrat',
        fontSize: 14,
        lineHeight: 19.2,
        fontWeight: "400",
        marginLeft: 10,
        color: "#BDBDBD"
    },
});