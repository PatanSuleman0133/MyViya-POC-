import { StyleSheet, Text, View ,Image} from 'react-native'
import React from 'react'

const TransactionBillCard = ({image}) => {
    return (
        <View testID='transaction-bill'>
            <Text style={styles.text}>Bills</Text>
            <View style={styles.card}>
                <Image testID='transaction-bill-image' source={image} style={styles.image} />
                <Text style={styles.text}>Please select From date and To date </Text>
            </View>
        </View>
    )
}

export default TransactionBillCard

const styles = StyleSheet.create({
    text: {
        marginTop: 15,
        marginLeft: 15,
        color: "4E4540",
        fontWeight: "700",
        fontSize: 14,
        lineHeight: 17,
      },
      card: {
        marginTop:15,
        width:374,
        height:408,
        alignSelf:'center',
        backgroundColor:"#FFFFFF",
        alignItems:"center",
        borderRadius:6,
        justifyContent:"center",
        // Shadow for iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        // Shadow for Android
        elevation: 9,
      },
      image:{
        width:80,
        height:80,
      }
})