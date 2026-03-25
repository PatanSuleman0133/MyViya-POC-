import { StyleSheet, View, ScrollView } from 'react-native'
import { useDispatch, useSelector } from 'react-redux';
import React, { useEffect, useState } from 'react'
import Card from '../../Components/ArtistDetailsCard';
import { Actor1 } from '../../Assets/ImagesURLS';
import Options from '../../Components/ArtistDetailsOptions';
import ReelCard from '../../Components/ArtistDetailsReelCard';
import MusicCard from '../../Components/ArtistDetailsMusicCard';
import { ReelsOn, ReelsOff, SongsOn, SongOff, GalleryOn, GalleryOff, Reel, Gallery, Music } from '../../Assets/ImagesURLS';
import { fetchDataRequest } from '../../Saga/Actions';
import Loading from '../../Components/Loading';

const ArtistDetails = ({ navigation }) => {
    const dispatch = useDispatch();
    const { artistdata: ArtistData, loading } = useSelector((state) => state.ArtistData);
    useEffect(() => {
        dispatch(fetchDataRequest());
    }, []);
    const data = ArtistData;
    const [reel, setReel] = useState(true);
    const [music, setMusic] = useState(false);
    const [gallery, setGallery] = useState(false);

    const toogleReel = () => {
        setReel(prevState => !prevState);
        setMusic(false);
        setGallery(false);
    };
    const toogleMusic = () => {
        setMusic(prevState => !prevState);
        setReel(false);
        setGallery(false);
    };
    const toogleGallery = () => {
        setGallery(prevState => !prevState);
        setMusic(false);
        setReel(false);

    };

    if (loading) {
        return (
            <Loading />
        );
    }

    return (
        <View testID='artist-details' style={styles.container}>
            <View style={styles.box}>
                <Card image={Actor1} name={data?.name} fullname={data?.fullName}
                    hashTag1={data?.hashTag1} hashTag2={data?.hashTag2} body={data?.body}
                    body2={data?.body2} body3={data?.body3} body4={data?.body4} body5={data?.body5} onPress={() => navigation.navigate('ArtistHashTag')} />
            </View>
            <View style={styles.box2}>
                <Options
                    reel={reel} music={music} gallery={gallery}
                    ReelsOn={ReelsOn} ReelsOff={ReelsOff} SongsOn={SongsOn} SongOff={SongOff}
                    GalleryOn={GalleryOn} GalleryOff={GalleryOff} onPress1={toogleReel}
                    onPress2={toogleMusic} onPress3={toogleGallery}
                />

                {reel &&
                    <ScrollView style={styles.box3} showsVerticalScrollIndicator={false}>
                        <ReelCard image={Reel} onPress={() => navigation.navigate('ReelScreen')} />
                        <ReelCard image={Reel} onPress={() => navigation.navigate('ReelScreen')} />
                        <ReelCard image={Reel} onPress={() => navigation.navigate('ReelScreen')} />
                    </ScrollView>
                }
                {music &&
                    <ScrollView style={styles.box3} showsVerticalScrollIndicator={false}>
                        <MusicCard image={Music} text={data?.song} onPress={() => navigation.navigate('ArtistAudioScreen', { song: data?.song })} />
                        <MusicCard image={Music} text={data?.song} />
                        <MusicCard image={Music} text={data?.song} />
                        <MusicCard image={Music} text={data?.song} />
                        <MusicCard image={Music} text={data?.song} />
                        <MusicCard image={Music} text={data?.song} />
                    </ScrollView>
                }
                {gallery &&
                    <ScrollView style={styles.box3} showsVerticalScrollIndicator={false}>
                        <ReelCard image={Gallery} onPress={() => navigation.navigate('ArtistImageScreen')} />
                        <ReelCard image={Gallery} onPress={() => navigation.navigate('ArtistImageScreen')} />
                        <ReelCard image={Gallery} onPress={() => navigation.navigate('ArtistImageScreen')} />
                        <ReelCard image={Gallery} onPress={() => navigation.navigate('ArtistImageScreen')} />
                    </ScrollView>
                }
            </View>
        </View>
    );
};

export default ArtistDetails;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFFFFF"
    },
    box: {
        width: 415,
        height: 270,
        backgroundColor: "#FFFFFF",
        shadowColor: '#000a',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 6,
        elevation: 6,
    },
    box2: {
        marginTop: 20,
        width: 375,
        height: 384,
        backgroundColor: '#FFFFFF',
        alignSelf: 'center',
    },
    box3: {
        position: 'absolute',
        width: 375,
        height: 384,
        marginTop: 70,
    },
});
