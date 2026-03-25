import { StyleSheet, Text, View, FlatList } from 'react-native';
import React from 'react';
import DataCard from './TransactionScreenBillDataMini';
import Line from './TransactionScreenLine';

const TransactionScreenBillData = ({ image, data,onPress }) => {
    return (
        <View testID='transactionscreen-billdata'>
            <Text style={styles.text}>Bills</Text>
            <View style={styles.card}>
                <FlatList
                    testID="transactionscreen-flatlist"
                    data={data}
                    renderItem={({ item, index }) => (
                        <View>
                            <DataCard image={image} month={item.month} amount={item.amount} duedate={item.dueDate} onPress={onPress} />
                            {index < data.length - 1 && <Line />}
                        </View>
                    )}
                    keyExtractor={(item, index) => index.toString()}
                    contentContainerStyle={styles.box}
                />
            </View>
        </View>
    );
};

export default TransactionScreenBillData;

const styles = StyleSheet.create({
    text: {
        marginTop: 15,
        marginLeft: 15,
        color: '#4E4540', // Fixed color
        fontWeight: '700',
        fontSize: 14,
        lineHeight: 17,
    },
    card: {
        marginTop: 15,
        width: 374,
        height: 408,
        alignSelf: 'center',
        borderRadius: 6,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        // Shadow for iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        // Shadow for Android
        elevation: 9,
    },
    box: {
        width: 354,
        alignSelf: 'center',
        marginBottom: 10,
    },
});
