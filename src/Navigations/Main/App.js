import React from 'react'
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { BackIcon, AppLogo } from '../../Assets/ImagesURLS';
import BackIcons from '../../Components/HeaderLeftIcon';

import Register from '../../Screens/RegisterScreens/Register';
import Register2 from '../../Screens/RegisterScreens/Register2';
import Register3 from '../../Screens/RegisterScreens/Register3';

import Login from '../../Screens/LoginScreens/Login';
import Login2 from '../../Screens/LoginScreens/Login2';
import ForgotPassword from '../../Screens/LoginScreens/ForgotPassword';
import Main from '../../Screens/Main';
import WelcomeScreen from '../../Screens/LoginScreens/WelcomeScreen';

import LiveEvents from '../../Screens/LiveEventsScreens/LiveEvents';
import LiveEventDetails from '../../Screens/LiveEventsScreens/LiveEventDetails';

import LocalContent from '../../Screens/LocalScreens/LocalContent';
import LocalArtist from '../../Screens/LocalScreens/LocalArtist';
import ArtistHashTag from '../../Screens/LocalScreens/ArtistHashTag';
import ArtistDetails from '../../Screens/LocalScreens/ArtistDetails';
import ReelScreen from '../../Screens/LocalScreens/ReelScreen';
import ArtistImageScreen from '../../Screens/LocalScreens/ArtistImageScreen';
import ArtistAudioScreen from '../../Screens/LocalScreens/ArtistAudioScreen';

import LocalEvents from '../../Screens/LocalEventsScreens/LocalEvents';
import LocalEventDetails from '../../Screens/LocalEventsScreens/LocalEventDetails';


import HelpSection from '../../Screens/HelpSectionScreens/HelpSectionScreen'
import FAQs from '../../Screens/HelpSectionScreens/FAQsScreen';
import SupportScreen from '../../Screens/HelpSectionScreens/SupportScreen';
import PhoneBookScreen from '../../Screens/HelpSectionScreens/PhoneBookScreen';

import Tab from '../SideMenu/App'
import StoreLocationScreen from '../../Screens/MenuScreens/StoreLocationScreen';
import PaymentScreen from '../../Screens/MenuScreens/PaymentScreen';
import PayBillScreen from '../../Screens/MenuScreens/PayBillScreen';
import MyPlanScreen2 from '../../Screens/MenuScreens/MyPlanScreen2';
import InvoiceScreen from '../../Screens/SideMenuScreens/InvoiceScreen';
import Details from '../../Screens/SideMenuScreens/Details';

import ChangePassword from '../../Screens/SideMenuScreens/ChangePassword';
import ChangeEmail from '../../Screens/SideMenuScreens/ChangeEmail';
import ChangeAddress from '../../Screens/SideMenuScreens/ChangeAddress';
import SecutirySettings from '../../Screens/SideMenuScreens/SecuritySettings';

import { Provider } from "react-redux";
import store from '../../Saga/Store';


const Stack = createStackNavigator();

const App = () => {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Welcome"
          screenOptions={({ navigation }) => ({
            headerTitleAlign: 'center',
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
                onPress={() => navigation.goBack()}
              />
            ),
          })}
        >
          <Stack.Screen name='Main' component={Main} options={{
            headerShown: false,
          }} />
          <Stack.Screen name='Welcome' component={WelcomeScreen} options={{
            headerShown: false,
          }} />
          <Stack.Screen name='Register1' component={Register} options={{
            title: 'REGISTER',
          }} />
          <Stack.Screen name='Register2' component={Register2} options={{
            title: "REGISTER",
          }} />
          <Stack.Screen name='Register3' component={Register3} options={{
            title: "REGISTER",
          }} />
          <Stack.Screen name='Login' component={Login} options={{
            headerShown: false,
          }} />
          <Stack.Screen name='Login2' component={Login2} options={{
            headerShown: false,
          }} />
          <Stack.Screen name='ForgotPassword' component={ForgotPassword} options={{
            title: 'FORGOT PASSWORD'
          }} />
          <Stack.Screen name='LiveEvents' component={LiveEvents} options={{
            title: 'LIVE EVENTS'
          }} />
          <Stack.Screen name='HelpSection' component={HelpSection} options={{
            title: 'HELP SECTION'
          }} />
          <Stack.Screen name='LocalContent' component={LocalContent} options={{
            title: 'LOCAL CONTENT',
            headerShown: true,
          }} />
          <Stack.Screen name='LocalArtist' component={LocalArtist} options={{
            title: 'LOCAL ARTIST'
          }} />
          <Stack.Screen name='ArtistDetails' component={ArtistDetails} options={{
            title: 'ARTIST DETAILS'
          }} />
          <Stack.Screen name='ArtistHashTag' component={ArtistHashTag} options={{
            title: 'HASHTAG'
          }} />
          <Stack.Screen name='ArtistImageScreen' component={ArtistImageScreen} options={{
            title: 'IMAGE'
          }} />
          <Stack.Screen name='ArtistAudioScreen' component={ArtistAudioScreen} options={{
            title: 'AUDIO'
          }} />
          <Stack.Screen name='LocalEvents' component={LocalEvents} options={{
            title: 'LOCAL EVENTS'
          }} />
          <Stack.Screen name='LocalEventDetails' component={LocalEventDetails} options={{
            title: 'EVENT DETAILS'
          }} />
          <Stack.Screen name='LiveEventDetails' component={LiveEventDetails} options={{
            title: 'EVENT DETAILS'
          }} />
          <Stack.Screen name='ReelScreen' component={ReelScreen} options={{
            headerShown: false,
          }} />
          <Stack.Screen name='FAQsScreen' component={FAQs} options={{
            title: "FAQ's"
          }} />
          <Stack.Screen name='SupportScreen' component={SupportScreen} options={{
            title: "SUPPORT TUTORIALS"
          }} />
          <Stack.Screen name='PhoneBookScreen' component={PhoneBookScreen} options={{
            title: "PHONE BOOK"
          }} />
          <Stack.Screen name='Tab' component={Tab} options={{
            headerShown: false,
          }} />
          <Stack.Screen name='StoreLocationScreen' component={StoreLocationScreen} options={{
            title: "STORE LOCATION",
            tabBarStyle: { display: 'none' },
          }} />
          <Stack.Screen name='PaymentScreen' component={PaymentScreen} options={{
            title: "PAY BILL"
          }} />
          <Stack.Screen name='PayBill2' component={PayBillScreen} options={{
            title: "PAY BILL"
          }} />
          <Stack.Screen name='InvoiceScreen' component={InvoiceScreen} options={{
            title: "INVOICE"
          }} />
          <Stack.Screen name='MyPlan2' component={MyPlanScreen2} options={{
            title: "PLAN",
          }} />
          <Stack.Screen name='Details' component={Details} options={{
            title: "DETAILS",
          }} />
          <Stack.Screen name='ChangeEmail' component={ChangeEmail} options={{
            title: "CHANGE EMAIL ID",
          }} />
          <Stack.Screen name='ChangePassword' component={ChangePassword} options={{
            title: "CHANGE PASSWORD",
          }} />
           <Stack.Screen name='ChangeAddress' component={ChangeAddress} options={{
            title: "CHANGE ADDRESS",
          }} />
          <Stack.Screen name='SecuritySettings' component={SecutirySettings} options={{
            title: "SECURITY SETTINGS",
          }} />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
};

export default App;