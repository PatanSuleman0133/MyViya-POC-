import { StyleSheet , View } from 'react-native'
import React from 'react'
import Card from '../../Components/MyPlanScreen2BigCard'
import MiniCard from '../../Components/MyplanScreen2imageCard'
import BillCard from '../../Components/MenuScreenBillCard'
import { GMSWireless } from '../../Assets/ImagesURLS';
import { Invoice,MyBill } from '../../Assets/ImagesURLS';


const MyPlanScreen2 = ({route,navigation}) => {
  const {details}=route.params || null;
  return (
    <View style={styles.container}>
      <Card image={GMSWireless} heading={details.service}
        text={details.accountNumber} rate={details.planRate} description={details.planDiscrip} />
      <View style={styles.cardContainer}>
        <MiniCard  image={MyBill} text={'My Bills'} 
        onPress={() => navigation.navigate('Tab', { screen: 'MyBill' })}
 />
        <MiniCard  image={Invoice} text={'Latest Invoice'} />
      </View>
      <View style={styles.billCardContainer}>
      <BillCard title={'Total Bill'} cost={details.total} services={details.serviceAccounts}
       btnText={'Pay Bill'} onPress={()=>navigation.navigate('PayBill2')}/>

      </View>
    </View>
  );
};

export default MyPlanScreen2;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  cardContainer:{
    marginTop:20,
    flexDirection:"row",
    alignSelf:"center",
    justifyContent:"space-between",
    alignItems:"center",
    width:382,
    height:150,
  },
  billCardContainer:{
    marginTop:30,
    alignSelf:"center",
    width: 382,
    height: 90,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F4F4F4",
  },
});