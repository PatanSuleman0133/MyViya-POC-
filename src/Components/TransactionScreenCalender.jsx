import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { Left, Right } from '../Assets/ImagesURLS';

const CalendarCard = ({onPress}) => {
    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <Text style={styles.headerYear}>2020</Text>
                <Text style={styles.headerDate}>Fri, Oct 6</Text>
            </View>

            <View style={styles.monthSelector}>
                <TouchableOpacity>
                    <Image source={Left} style={styles.arrowIcon} />
                </TouchableOpacity>
                <Text style={styles.monthText}>October</Text>
                <TouchableOpacity>
                    <Image source={Right} style={styles.arrowIcon} />
                </TouchableOpacity>
            </View>
            <View style={styles.weekdays}>
                <Text style={styles.weekdayText}>S</Text>
                <Text style={styles.weekdayText}>M</Text>
                <Text style={styles.weekdayText}>T</Text>
                <Text style={styles.weekdayText}>W</Text>
                <Text style={styles.weekdayText}>T</Text>
                <Text style={styles.weekdayText}>F</Text>
                <Text style={styles.weekdayText}>S</Text>
            </View>

            <View style={styles.datesContainer}>
                {[...Array(5)].map((_, weekIndex) => (
                    <View key={weekIndex} style={styles.weekRow}>
                        {[...Array(7)].map((_, dayIndex) => {
                            const date = weekIndex * 7 + dayIndex + 1;
                            const isSelected = date === 6 || date === 28;
                            return (
                                <TouchableOpacity
                                    key={dayIndex}
                                    style={[
                                        styles.dateBox,
                                        isSelected && styles.selectedDateBox,
                                    ]}
                                    onPress={onPress}
                                >
                                    <Text
                                        style={[
                                            styles.dateText,
                                            isSelected && styles.selectedDateText,
                                        ]}
                                    >
                                        {date <= 30 ? date : ''}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                ))}
            </View>
        </View>
    );
};

export default CalendarCard;

const styles = StyleSheet.create({
    card: {
        marginTop: 15,
        width: 373,
        height:344,
        borderRadius: 6,
        backgroundColor: '#FFFFFF',
        alignSelf: 'center',
        // Shadow for iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.25,
        shadowRadius: 6,
        // Shadow for Android
        elevation: 8,
    },
    header: {
        width: 373,
        borderTopLeftRadius:6,
        borderTopRightRadius:6,
        height: 60,
        backgroundColor: '#0098BA',
        justifyContent: 'center',
        paddingHorizontal: 15,
    },
    headerYear: {
        fontFamily: 'montserrat',
        fontSize: 12,
        lineHeight: 14.63,
        color: '#FFFFFF',
        fontWeight: '400',
    },
    headerDate: {
        fontFamily: 'montserrat',
        fontSize: 21,
        lineHeight: 25.6,
        color: '#FFFFFF',
        fontWeight: '700',
    },
    monthSelector: {
        width:334.09,
        height:15,
        alignSelf:'center',
        marginTop: 15,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
    },
    monthText: {
        fontFamily: 'montserrat',
        fontSize: 12,
        fontWeight: '400',
        color: '#4E4540',
        lineHeight:14.63,
    },
    arrowIcon: {
        width: 4.09,
        height: 7.88,
    },
    weekdays: {
        width:334.09,
        height:15,
        alignSelf:"center",
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: 10,
    },
    weekdayText: {
        fontFamily: 'montserrat',
        fontSize: 12,
        fontWeight: '400',
        color: '#4E4540',
    },
    datesContainer: {
        marginTop: 10,
        alignItems: 'center',
    },
    weekRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '90%',
        marginVertical: 5,
    },
    dateBox: {
        width: 32,
        height: 32,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 16,
    },
    selectedDateBox: {
        backgroundColor: '#0098BA',
    },
    dateText: {
        fontFamily: 'montserrat',
        fontSize: 12,
        fontWeight: '400',
        color: '#7F7770',
    },
    selectedDateText: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
});
