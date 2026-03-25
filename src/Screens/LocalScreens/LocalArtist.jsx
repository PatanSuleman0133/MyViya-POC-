import { ScrollView, StyleSheet, View } from 'react-native'
import React, { useState } from 'react'
import { Search } from '../../Assets/ImagesURLS';
import SearchCard from '../../Components/LocalArtistSearchCard';
import { Actor1, Actor2, Actor3 } from '../../Assets/ImagesURLS';
import Actors from '../../Components/ActorCardContainer';


const LocalArtist = ({navigation}) => {
    const [search, setSearch] = useState('');
    return (
        <View testID='local-artist' style={styles.container}>
            <View style={styles.box}>
                <SearchCard image={Search} placeholder={'Search by name'}
                    onChangeText={setSearch} value={search} />

                <ScrollView style={styles.box2} showsVerticalScrollIndicator={false}>
                    <Actors image1={Actor1} name1={'DJ Avalanche'} onPress1={()=>navigation.navigate('ArtistDetails')}
                        image2={Actor2} name2={'Stepaine Chalana..'}
                        image3={Actor3} name3={'Chef Julius Jackson'}
                         />
                    <Actors />
                    <Actors />
                    <Actors />
                    <Actors />
                    <Actors />
                    <Actors />
                </ScrollView>
            </View>


        </View>
    );
};

export default LocalArtist;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFFFFF",
    },
    box: {
        marginTop: 30,
        alignSelf: "center",
        width: 366,
        height: 616,
        backgroundColor: '#FFFFFF',
    },
    box2: {
        width: 364,
        height: 552,
        alignSelf: "center",
        marginTop: 24,
    },
});