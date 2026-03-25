import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import DrawIcon from '../../Components/HeaderLeftIcon'
import HeaderRight from '../../Components/HeaderRightIcon'
import { HelpSection, Drawer, AppLogo, BackIcon, AccountOff, AccountOn, Chat, HomeOn, HomeOff, MyPlanOn, MyPlanOff, PayBillOn, PayBillOff } from "../../Assets/ImagesURLS";
import BackIcons from '../../Components/HeaderLeftIcon';
import TabBarIcon from "../../Components/TabBarIcon";
import TabBarText from '../../Components/TabBarText'

import HomeScreen from '../../Screens/MenuScreens/HomeScreen';
import PayBillScreen from "../../Screens/MenuScreens/PayBillScreen";
import ChatScreen from "../../Screens/MenuScreens/ChatScreen";
import MyAccountScreen from "../../Screens/MenuScreens/MyAccountScreen";
import MyPlanScreen from "../../Screens/MenuScreens/MyPlanScreen";

const Tab = createBottomTabNavigator();

const App = () => {
    return (
        <Tab.Navigator initialRouteName="Home"
            screenOptions={({ navigation }) => ({
                headerTitleAlign: "center",
                headerTitleStyle: {
                    fontSize: 16,
                    lineHeight: 17.07,
                    fontFamily: 'montserrat',
                    color: '#F36F21',
                    fontWeight: '700',
                },
                headerLeft: () => (<DrawIcon image1={Drawer} image2={AppLogo} onPress={() => navigation.openDrawer()} />),
                headerRight: () => (<HeaderRight image={HelpSection} onPress={() => navigation.navigate('HelpSection')} />),
            })}
        >
            <Tab.Screen name='Home' component={HomeScreen} options={{
                title: "WELCOME SCOTT",
                tabBarLabel: ({ focused }) => (
                    <TabBarText focused={focused} label={'Home'} />
                ),
                tabBarIcon: ({ focused }) => (
                    <TabBarIcon focused={focused} iconOn={HomeOn} iconOff={HomeOff} />
                ),
            }} />
            <Tab.Screen name='PayBill' component={PayBillScreen} options={{
                title: 'PAY BILL',
                tabBarLabel: ({ focused }) => (
                    <TabBarText focused={focused} label={'Pay Bill'} />
                ),
                tabBarIcon: ({ focused }) => (
                    <TabBarIcon focused={focused} iconOn={PayBillOn} iconOff={PayBillOff} />
                ),
            }} />
            <Tab.Screen name='MyPlan' component={MyPlanScreen} options={({ navigation }) => ({
                title: 'PLANS',
                headerTitleStyle: {
                    fontSize: 16,
                    lineHeight: 17.07,
                    fontFamily: 'montserrat',
                    color: '#F36F21',
                    fontWeight: '700',
                },
                headerLeft: () => (
                    <BackIcons
                        image1={BackIcon}
                        image2={AppLogo}
                        onPress={() => navigation.navigate('Home')}
                    />
                ),
                headerRight: null,
                tabBarLabel: ({ focused }) => (
                    <TabBarText focused={focused} label={'My Plans'} />
                ),
                tabBarIcon: ({ focused }) => (
                    <TabBarIcon focused={focused} iconOn={MyPlanOn} iconOff={MyPlanOff} />
                ),
            })} />

            <Tab.Screen name='MyAccount' component={MyAccountScreen} options={{
                title: 'MY ACCOUNT',
                //tabBarLabel: "Account",
                tabBarLabel: ({ focused }) => (
                    <TabBarText focused={focused} label={'Account'} />
                ),
                tabBarIcon: ({ focused }) => (
                    <TabBarIcon focused={focused} iconOn={AccountOn} iconOff={AccountOff} />
                ),
            }} />
            <Tab.Screen name='Chat' component={ChatScreen} options={{
                title: 'CHATS',
                tabBarLabel: "Chat",
                tabBarLabel: ({ focused }) => (
                    <TabBarText focused={focused} label={'Chat'} />
                ),
                tabBarIcon: ({ focused }) => (
                    <TabBarIcon focused={focused} iconOn={Chat} iconOff={Chat} />
                ),
            }} />

        </Tab.Navigator>
    );
};
export default App;