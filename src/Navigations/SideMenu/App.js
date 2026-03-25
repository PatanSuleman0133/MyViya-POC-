import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { BackIcon, AppLogo } from '../../Assets/ImagesURLS';
import BackIcons from '../../Components/HeaderLeftIcon';
import Menu from '../Menu/App';
import LocalContent from "../../Screens/LocalScreens/LocalContent";
import MyInfoScreen from "../../Screens/SideMenuScreens/MyInfoScreen";
import MyBillScreen from "../../Screens/SideMenuScreens/MyBillScreen";
import PaymentHistoryScreen from "../../Screens/SideMenuScreens/PaymentHistoryScreen";
import PromotionScreen from "../../Screens/SideMenuScreens/PromotionScreen";
import SpeedTestScreen from "../../Screens/SideMenuScreens/SpeedTestScreen";
import DeleteAccount from "../../Screens/SideMenuScreens/DeleteAccount";
import CustomDrawerContent from "../../Components/SideMenu";
import { HomeOn, AccountOn, Bill, Payment, VideoPlay, Promotion, Gin, Delete } from "../../Assets/ImagesURLS";
import SideMenuImage from "../../Components/SideMenuImage";
import SideMenuTitle from "../../Components/SideMenuTitle";

const Draw = createDrawerNavigator();
const App = () => {
    return (
        <Draw.Navigator initialRouteName="Menu"
            drawerContent={(props) => (<CustomDrawerContent {...props} />)}
            screenOptions={({ navigation }) => ({
                drawerStyle: {
                    width: 326,
                },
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
                drawerActiveBackgroundColor: "#eee",

            })}
        >
            <Draw.Screen name="Menu" component={Menu} options={{
                headerShown: false,
                drawerLabel: () => (
                    <SideMenuTitle text={'Home'} />
                ),
                drawerIcon: () => (
                    <SideMenuImage image={HomeOn} />
                ),
            }} />
            <Draw.Screen name="MyInfo" component={MyInfoScreen} options={{
                title: 'MY INFO',
                drawerLabel: () => (
                    <SideMenuTitle text={'My Info'} />
                ),
                drawerIcon: () => (
                    <SideMenuImage image={AccountOn} />
                ),

            }} />
            <Draw.Screen name="MyBill" component={MyBillScreen} options={{
                title: 'TRANSACTIONS',
                drawerLabel: () => (
                    <SideMenuTitle text={'My Bills'} />
                ),
                drawerIcon: () => (
                    <SideMenuImage image={Bill} />
                ),
            }} />
            <Draw.Screen name="PaymentHistory" component={PaymentHistoryScreen} options={{
                title: "PAYMENT METHODS",
                drawerLabel: () => (
                    <SideMenuTitle text={'Payment History'} />
                ),
                drawerIcon: () => (
                    <SideMenuImage image={Payment} />
                ),
            }} />
            <Draw.Screen name="WatchLiveTv" component={LocalContent} options={{
                title: "LOCAL CONTENT",
                drawerLabel: () => (
                    <SideMenuTitle text={'Watch Live TV'} />
                ),
                drawerIcon: () => (
                    <SideMenuImage image={VideoPlay} />
                ),
            }} />
            <Draw.Screen name="Promotions" component={PromotionScreen} options={{
                title: 'PROMATIONS',
                drawerLabel: () => (
                    <SideMenuTitle text={'Promotions'} />
                ),
                drawerIcon: () => (
                    <SideMenuImage image={Promotion} />
                ),
            }} />
            <Draw.Screen name="SpeedTest" component={SpeedTestScreen} options={{
                title: 'SPEED TEST',
                drawerLabel: () => (
                    <SideMenuTitle text={'Speed Test'} />
                ),
                drawerIcon: () => (
                    <SideMenuImage image={Gin} />
                ),
            }} />
            <Draw.Screen name="DeleteAccount" component={DeleteAccount} options={{
                title: 'DELETE ACCOUNT',
                drawerLabel: () => (
                    <SideMenuTitle text={'Delete Account'} />
                ),
                drawerIcon: () => (
                    <SideMenuImage image={Delete} />
                ),
            }} />
        </Draw.Navigator>
    );
};
export default App;
