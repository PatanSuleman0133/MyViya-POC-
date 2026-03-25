// import React from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, Image, Platform, StatusBar } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context'; // For proper safe area handling
// import { BackIcon } from '../Assets/ImagesURLS';

// export default function CustomHeader() {
//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <View style={styles.headerContainer}>
//         <TouchableOpacity style={styles.iconContainer}>
//           <Image source={BackIcon} style={styles.icon} />
//         </TouchableOpacity>

//         <Text style={styles.title}>WELCOME SCOTT</Text>

//         <TouchableOpacity style={styles.iconContainer}>
//           <Image source={BackIcon} style={styles.icon} />
//         </TouchableOpacity>
//       </View>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safeArea: {
//     backgroundColor: '#FFF', // Matches the header's background color
//     paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0, // Adds status bar padding on Android
//   },
//   headerContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     backgroundColor: '#FFF',
//     paddingVertical: 10,
//     paddingHorizontal: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: '#E6E6E6',
//     height: 60,
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#E87622', // Orange color used for the text
//   },
//   iconContainer: {
//     padding: 5,
//   },
//   icon: {
//     width: 24,
//     height: 24,
//     resizeMode: 'contain',
//   },
// });
