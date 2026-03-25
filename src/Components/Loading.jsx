import React from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";

const Loading = () => {
    return (
        <View testID='loading-indicator' style={[styles.container, styles.loadingContainer]}>
            <ActivityIndicator size={'large'} color="tomato" />
        </View>
    );

};
const styles=StyleSheet.create({
    container: {
        flex: 1,
        justifyContent:"center",
        alignItems:"center",
        backgroundColor: '#FFFFFF',
      },
      loadingContainer: {
        justifyContent: 'center',
        alignItems: 'center',
      },
});
export default Loading;