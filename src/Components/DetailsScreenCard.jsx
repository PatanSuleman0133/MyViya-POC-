import { StyleSheet, Text, View ,Image} from 'react-native'
import React from 'react'

const DetailsScreenCard = ({image,data}) => {
  return (
    <View style={styles.card}>
    <Image testID='image' source={image} style={styles.image} />
    <View style={styles.textBox}>
      <Text style={styles.title}>{data?.title}</Text>
    </View>
    <View style={styles.textBox}>
      <Text style={styles.body}>{data?.body1}</Text>
    </View>
    <View style={styles.textBox}>
      <Text style={styles.body}>{data?.body2}</Text>
    </View>
    <View style={styles.line}></View>
    <View style={styles.box}>
      <Text style={styles.boxText}>Plans Starting at</Text>
      <Text style={[styles.boxText,{fontWeight:'700',fontSize:32,color:"#000000"}]}>{data?.total}</Text>
    </View>
  </View>
  )
}

export default DetailsScreenCard

const styles = StyleSheet.create({
    card: {
        marginTop: 15,
        width: 374,
        height: 614,
        alignItems: "center",
        borderRadius: 6,
        backgroundColor: "#FFFFFF",
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        elevation: 10,
      },
      image: {
        width: 374,
        height: 214,
        borderRadius: 6,
      },
      textBox: {
        marginTop: 20,
        marginBottom:5,
        marginRight: 15,
        width: 307,
      },
      title: {
        fontFamily: 'montserrat',
        fontSize: 17,
        lineHeight: 23,
        fontWeight: "700",
        color: '#4E4540',
      },
      body: {
        fontFamily: "montserrat",
        fontSize: 12,
        lineHeight: 14.63,
        color: "#000000",
        fontWeight: "400",
      },
      line: {
        marginTop: 15,
        width: 322.5,
        borderWidth: 0.8,
        borderColor: "#CCC7BD",
      },
      box: {
        marginLeft: 25,
        width: 167,
        height: 73,
        alignSelf: "flex-start",
        marginTop: 15,
        justifyContent:"center",
      },
      boxText:{
        fontFamily:'monserrat',
        color:"#4E4540",
        fontSize:12,
        lineHeight:40,
        fontWeight:"500",
      }
})