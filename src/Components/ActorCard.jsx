import { StyleSheet, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { DefaultActor } from '../Assets/ImagesURLS';

const ActorCard = ({ image, name,onPress }) => {
    return (
        <TouchableOpacity testID="actor-card" style={styles.card} onPress={onPress} >
            <Image testID="actor-image" source={image ? image : DefaultActor} style={styles.image} />
            <Text style={styles.text}>{name ? name:'Artist 1'} </Text>
        </TouchableOpacity>
    );
};

export default ActorCard;

const styles = StyleSheet.create({
    card: {
        width: 88,
        height: 111,
    },
    image: {
        width: 70,
        height: 70,
        backgroundColor: '#FFFFFF',
        alignSelf: "center",
    },
    text: {
        marginTop: 5,
        fontWeight: "600",
        fontSize: 12,
        textAlign: "center",
        color: "#000000",
    },
});