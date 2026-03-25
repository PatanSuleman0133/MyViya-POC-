import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Instagram, Tiktok, Twitter, Facebook } from '../Assets/ImagesURLS';
import MiniCard from '../Components/MinisocialMediaCard';

const ArtistDetailsCard = ({ image, name, fullname, hashTag1, hashTag2, body, body2, body3, body4, body5,onPress }) => {
    return (

        <View testID='artist-details-card' style={styles.card}>
            <View style={styles.box}>
                <Image testID='cardimage' source={image} style={styles.image} />
                <View >
                    <Text style={styles.text}>{name}</Text>
                    <Text style={[styles.text2, { color: "#4E4540" }]}>{fullname}</Text>
                    <View style={{ flexDirection: "row" }}>
                        <TouchableOpacity onPress={onPress}>
                            <Text style={[styles.text2, { color: '#0098BA' }]}>{hashTag1}</Text>
                        </TouchableOpacity>
                        <Text style={[styles.text2, { color: '#0098BA' }]}>{hashTag2}</Text>
                    </View>
                </View>
            </View>
            <View style={styles.box2}>
                <Text style={styles.text3}>{body}</Text>
                <Text style={styles.text3}>{body2}</Text>
                <Text style={styles.text3}>{body3}</Text>
                <Text style={styles.text3}>{body4}</Text>
                <Text style={styles.text3}>{body5}</Text>
                <View style={styles.box3}>
                    <View >
                        <MiniCard image={Instagram} name={"Instagram"} />
                    </View>
                    <View style={styles.miniBox}>
                        <MiniCard image={Facebook} name={"Facebook"} />
                    </View>
                    <View style={styles.miniBox}>
                        <MiniCard image={Tiktok} name={"TikTok"} />
                    </View>
                    <View style={styles.miniBox}>
                        <MiniCard image={Twitter} name={"Twitter"} />
                    </View>
                </View>
            </View>
        </View>
    );
};
export default ArtistDetailsCard;

const styles = StyleSheet.create({
    card: {
        marginTop: 20,
        marginLeft: 14,
        width: 375,
        height: 235,
        backgroundColor: "#FFFFFF",

    },
    box: {
        width: 250,
        height: 70,
        flexDirection: "row",
    },
    image: {
        width: 70,
        height: 70,
        marginRight: 8,
    },
    text: {
        fontFamily: "montserrat",
        fontSize: 18,
        color: "#000000",
        fontWeight: "700",
        lineHeight: 21.94,
    },
    text2: {
        fontFamily: "montserrat",
        fontSize: 13.2,
        fontWeight: '500',
        lineHeight: 19.93,
    },
    box2: {
        width: 375,
        height: 149,
        marginTop: 15,
        alignSelf: 'center',
    },
    text3: {
        fontSize: 13.2,
        lineHeight: 18,
        fontFamily: "montserrat",
        fontWeight: '400',
        color: "#000000",
    },
    box3: {
        marginTop: 17,
        flexDirection: 'row',
        width: 375,
        height: 48,
    },
    miniBox: {
        marginLeft: 15,
    }
});