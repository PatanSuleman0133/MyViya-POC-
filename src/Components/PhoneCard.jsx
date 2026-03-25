import { StyleSheet, Text,Image,TouchableOpacity} from 'react-native'
import React from 'react'
import { Phone } from '../Assets/ImagesURLS'

const PhoneCard = ({text,onPress}) => {
  return (
    <TouchableOpacity testID='phone-card' style={styles.cntainer} onPress={onPress}>
        <Image testID='phonecard-image' source={Phone}
        style={styles.image} />
      <Text style={styles.text}>{text}</Text>
    </TouchableOpacity>
  );
};

export default PhoneCard;

const styles = StyleSheet.create({
    cntainer:{
        flexDirection:'row',
        width:184,
        height:30,
        backgroundColor:'#0098BA',
        alignItems:'center',
        borderRadius:6,
    },
    image:{
        width:16,
        height:16,
        marginLeft:20,

    },
    text:{
        fontFamily:'montserrat',
        marginLeft:10,
        fontSize:14,
        lineHeight:14,
        fontWeight:'700',
        color:'#FFFFFF',
    },
});