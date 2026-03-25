import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Alert } from 'react-native';
import { DrawerItemList } from '@react-navigation/drawer';
import PrepaidHeader from './SideMenuHeader';
import { Close, Logout } from '../Assets/ImagesURLS';
import auth from '@react-native-firebase/auth';
import { useDispatch } from 'react-redux';
import { logoutUser } from '../Saga/Actions';

const SideMenu = (props) => {
    const dispatch = useDispatch();
    const handleLogout = async () => {
        try {
            await auth().signOut();
            dispatch(logoutUser());
            props.navigation.navigate('Login');
        } catch (error) {
            Alert.alert('Error', error.message);
        }
    };

    return (
        <View style={styles.drawerContainer}>
            <View style={styles.innerContainer}>
                <TouchableOpacity onPress={() => props.navigation.closeDrawer()}>
                    <Image source={Close} style={{ width: 24, height: 24, marginRight: 10 }} />
                </TouchableOpacity>
            </View>
            <View style={styles.iconHeader}>
                <PrepaidHeader/>
            </View>
            <View style={styles.drawerItems}>
                <DrawerItemList {...props} />
            </View>
            <TouchableOpacity
                style={styles.logoutButton}
                onPress={handleLogout}
            >
                <Image source={Logout} style={{ width: 20, height: 20, marginRight: 10 }} />
                <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
        </View>
    );
};

export default SideMenu;

const styles = StyleSheet.create({
    drawerContainer: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    innerContainer: {
        width: 326,
        height: 40,
        top: 50,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'flex-end',
    },
    iconHeader: {
        marginTop: 40,
    },
    drawerItems: {
        flex: 1,
        paddingTop: 10,
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        borderTopWidth: 0.5,
        width: 326,
        borderTopColor: '#EA638B',
        marginBottom: 20,
    },
    logoutText: {
        fontSize: 15,
        fontWeight: '400',
        fontFamily: "monserrat",
        lineHeight: 17.07,
        color: '#000000',
        marginLeft: 10,
    },
});
