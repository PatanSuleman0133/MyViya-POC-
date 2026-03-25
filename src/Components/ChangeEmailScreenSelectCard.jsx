import { StyleSheet, View } from 'react-native'
import React from 'react'
import TextCard from './PaymentScreenTextCard';
import Drop from './ChangeEmailScreenDrop';

const ChangeEmailScreenSelectCard = ({drop,image,onPress,onPress1,onPress2}) => {
  return (
    <View testID='change-selector'>
    <TextCard text={'Select'} image={image}
      heading={'Select email you wish to change'} onPress={onPress} />
    {drop &&
      <Drop text1={'Primary email ID'}
        onPress1={onPress1}
        text2={'Secondary email ID'}
        onPress2={onPress2} />
    }
  </View>
  )
}

export default ChangeEmailScreenSelectCard

const styles = StyleSheet.create({})
