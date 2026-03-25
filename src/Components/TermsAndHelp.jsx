import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { Terms, QuestionMark } from '../Assets/ImagesURLS';

const TermsAndHelp = ({onPress}) => {
   
    return (
        <View testID='terms-help' style={styles.ContainerBottom} >
            <TouchableOpacity style={styles.termsContainer} onPress={onPress}>
                <Image testID='term-image' source={Terms}
                    style={styles.termsImage} />
                <Text style={styles.termsText} >Terms & Conditions</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.HelpContainer} onPress={onPress}>
                <Image testID='help-image' source={QuestionMark}
                    style={styles.termsImage} />
                <Text style={styles.termsText}>Help Section</Text>
            </TouchableOpacity>
        </View>
    );
};

export default TermsAndHelp;

const styles = StyleSheet.create({
    ContainerBottom: {
        flexDirection: "row",
        justifyContent: 'space-around',
        width: 388,
    },
    termsContainer: {
        width: 168,
        height: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    termsImage: {
        width: 20,
        height: 20,
    },
    termsText: {
        color: '#FFFFFF',
        fontSize: 14,
        lineHeight: 17.07,
        fontWeight: '600',
    },
    HelpContainer: {
        width: 120,
        height: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },

});