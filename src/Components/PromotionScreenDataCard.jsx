import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { OfferLogo } from '../Assets/ImagesURLS'

const PromotionScreenDataCard = ({title, body,offer,cost,onPress}) => {
  return (
    <TouchableOpacity testID='promotionscreen-datacard' style={styles.container} onPress={onPress}>
        <View style={styles.card}>
            <Text style={styles.text}>{title}</Text>
            <Text style={styles.body}>{body}</Text>
        </View>
        <View style={styles.box}>
            <View style={styles.miniBox}>
                <Text style={styles.miniText}>Plans Starting at </Text>
                <Text style={[styles.miniText,{fontSize:21,fontWeight:"700"}]}>{cost}</Text>

            </View>
            <View style={styles.miniBox2}>
                <Image testID='promotiondatacard-image' source={OfferLogo} style={styles.image} />
                <Text style={styles.offer}>{offer}</Text>
            </View>
        </View>
    </TouchableOpacity>
  )
};

export default PromotionScreenDataCard

const styles = StyleSheet.create({
    container:{
        width:374,
        height:182,
        borderRadius:6,
        marginTop:10,
        alignItems:"center",
        justifyContent:"center",
        backgroundColor:"#FFFFFF",
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        elevation: 10,
    },
    card:{
        width:348,
        height:94,
        backgroundColor:"#F4F4F4",
        borderRadius:6,
        justifyContent:"center",
        padding:15,
    },
    text:{
        fontWeight:"800",
        fontFamily:"montserrat",
        fontSize:17,
        lineHeight:17,
        color:"#F36F21",
        marginBottom:8,
    },
    body:{
        fontSize:14,
        lineHeight:17,
        fontWeight:"700",
        color:"#4E4540",
    },
    box:{
        width:330,
        height:47,
        marginTop:10,
        flexDirection:"row",
        justifyContent:"space-between",
        alignItems:"center",
    },
    miniBox:{
        width:110,
        height:47,
        alignItems:"flex-start",
        justifyContent:"center",
    },
    miniBox2:{
        width:86,
        height:17,
        flexDirection:"row",
        alignItems:"center",
        justifyContent:"space-between"
    },
    image:{
        width:15,
        height:15,
        alignSelf:"center",
    
    },
    offer:{
        fontWeight:"900",
        fontSize:14,
        lineHeight:17,
        color:"#FC3B3B",
        alignSelf:"center",
    },
    miniText:{
        fontFamily:"montserrat",
        fontSize:12,
        lineHeight:25,
        fontWeight:"500",
        color:"#4E4540",
    }
})