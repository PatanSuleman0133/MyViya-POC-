import { StyleSheet, View } from 'react-native'
import React from 'react'

const TransactionScreenLine = () => {
    return (
        <View  testID='transaction-line' style={styles.line}></View>
    )
}

export default TransactionScreenLine

const styles = StyleSheet.create({
    line: {
        marginTop: 12,
        marginBottom: 12,
        width: 354,
        height: 1,
        borderWidth: 1,
        borderColor: "#F4F4F4",
    }
})