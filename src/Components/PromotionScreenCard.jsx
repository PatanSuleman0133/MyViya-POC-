import { StyleSheet, Text, FlatList, View } from 'react-native'
import React from 'react'
import Card from './PromotionScreenDataCard';

const PromotionScreenCard = ({ data, onPress }) => {
    return (
        <View testID='promotionScreen-card' style={{flex:1}}>
            <Text style={styles.text}>All Services</Text>
            <FlatList
                data={data}
                renderItem={({ item, index }) => (
                    <Card title={item?.title} body={item?.body} offer={item?.offer} cost={item?.cost} onPress={onPress} />
                )}
                keyExtractor={(item, index) => index.toString()}
                contentContainerStyle={styles.card}
                showsVerticalScrollIndicator={false}
            />
        </View>
    )
}

export default PromotionScreenCard

const styles = StyleSheet.create({
    text: {
        marginTop: 5,
        marginLeft: 15,
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "700",
        color: "#000000",
        fontFamily: 'montserrat',
    },
    card: {
        marginTop: 15,
        alignSelf: "center",
        width: 374,
    }
})