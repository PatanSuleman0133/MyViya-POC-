import { StyleSheet, View } from 'react-native'
import React from 'react'
import ActorCard from '../Components/ActorCard';

const ActorCardContainer = ({ image1, name1, image2, name2, image3, name3 ,onPress1}) => {
    return (
        <View testID='actor-card-container' style={styles.cardBox}>
            <ActorCard image={image1} name={name1} onPress={onPress1}/>
            <ActorCard image={image2} name={name2} />
            <ActorCard image={image3} name={name3}/>
            <ActorCard />
        </View>

    );
};

export default ActorCardContainer;

const styles = StyleSheet.create({
    cardBox: {
        width: 364,
        height: 111,
        flexDirection: "row",
    },
});