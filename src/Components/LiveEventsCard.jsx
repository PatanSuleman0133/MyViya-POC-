import { TouchableOpacity,StyleSheet,Image } from 'react-native'
import React from 'react'
import { LiveEvents } from '../Assets/ImagesURLS';

const LiveEventCard = ({onPress}) => {
   
    return (
        <TouchableOpacity testID='cus-button' style={styles.container} onPress={onPress} >
            <Image testID='cus-image' source={LiveEvents} 
            style={styles.image}/>
        </TouchableOpacity>
    );
};

export default LiveEventCard;
const styles = StyleSheet.create({
    container: {
        width: 176,
        height: 160,
        
    },
    image:{
        width:176,
        height:160,
        borderRadius:6,
    },
});