import { StyleSheet, Text, View, Image, Switch } from 'react-native'
import React, { useState } from 'react'

const SecurityScreenCard = ({ heading, text, image }) => {
    const [isEnabled, setIsEnabled] = useState(false);

    const toggleSwitch = () => setIsEnabled(previousState => !previousState);
    return (
        <View testID='securityscreen-card' style={styles.box}>
            <Image testID='securityscreencard-image' source={image} style={styles.image} />
            <View style={styles.textBox}>
                <Text style={styles.text}>{heading}</Text>
                <Text style={[styles.text, { fontSize: 12, color: "#7F7770", fontWeight: "400" }]}>{text}</Text>
            </View>
            <View style={{marginLeft:10,}}>
                <Switch
                    testID='card-switch'
                    trackColor={{ false: '#D9D9D9', true: '#0098BA' }}
                    thumbColor={isEnabled ? '#FFFFFF' : '#FFFFFF'}
                    ios_backgroundColor="#D9D9D9"
                    onValueChange={toggleSwitch}
                    value={isEnabled}
                    style={styles.switch} />
            </View>
        </View>
    )
}

export default SecurityScreenCard

const styles = StyleSheet.create({
    box: {
        width: 345,
        height: 38,
        flexDirection: "row",
        alignItems: "center",
    },
    switch: {
        transform: [{ scaleX: 0.85 }, { scaleY: 0.8 }],
    },
    text: {
        fontFamily: "montserrat",
        fontSize: 14,
        lineHeight: 17,
        fontWeight: "700",
        color: "#4E4540"
    },
    textBox: {
        marginLeft: 5,
        marginRight:10,
        width:220,
        height:38,
    },
    image: {
        width: 30,
        height: 30,
        marginRight: 10,
    }
})