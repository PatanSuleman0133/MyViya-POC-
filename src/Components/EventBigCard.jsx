import { StyleSheet, ScrollView, View } from 'react-native'
import React from 'react'
import EventCard from '../Components/EventCard';
const EventBigCard = ({ image, title, date, location, onPress }) => {
    return (
        <View testID='event-bigcard' style={styles.box}>
            <ScrollView style={styles.box2} showsVerticalScrollIndicator={false}>
                <EventCard image={image} title={title} date={date} location={location} onPress={onPress} />
                <EventCard image={image} title={title} date={date} location={location} onPress={onPress} />
                <EventCard image={image} title={title} date={date} location={location} onPress={onPress} />
                <EventCard image={image} title={title} date={date} location={location} onPress={onPress} />
                <EventCard image={image} title={title} date={date} location={location} onPress={onPress} />
                <EventCard image={image} title={title} date={date} location={location} onPress={onPress} />
                <EventCard image={image} title={title} date={date} location={location} onPress={onPress} />
                <EventCard image={image} title={title} date={date} location={location} onPress={onPress} />
                <EventCard image={image} title={title} date={date} location={location} onPress={onPress} />
                <EventCard image={image} title={title} date={date} location={location} onPress={onPress} />
            </ScrollView>
        </View>
    );
};

export default EventBigCard;

const styles = StyleSheet.create({
    box: {
        marginTop: 50,
        padding: 5,
        width: 374,
        height: 636,
        backgroundColor: '#FFFFFF',
        borderRadius: 14,
        alignItems: 'center',
        //for ios
        shadowColor: 'black',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        //for android 
        elevation: 5,
    },
    box2: {
        marginTop: 10,
        width: 370,
        height: 620,
        alignSelf: 'center',
        borderRadius: 10,
        backgroundColor: '#F0F0F0',
    },
});