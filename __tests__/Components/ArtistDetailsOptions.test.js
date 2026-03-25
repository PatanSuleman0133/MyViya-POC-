import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import ArtistDetailsOptions from "../../src/Components/ArtistDetailsOptions";

const mockOnPress1=jest.fn();
const mockOnPress2=jest.fn();
const mockOnPress3=jest.fn();
const props = {
    reel: true,
    music: false,
    gallery: true,
    ReelsOn: { uri: 'reels-on-image' },
    ReelsOff: { uri: 'reels-off-image' },
    SongsOn: { uri: 'songs-on-image' },
    SongOff: { uri: 'songs-off-image' },
    GalleryOn: { uri: 'gallery-on-image' },
    GalleryOff: { uri: 'gallery-off-image' },
    onPress1: mockOnPress1,
    onPress2: mockOnPress2,
    onPress3: mockOnPress3,
};

describe('ArtistDetailsOptions component',()=>{

    it('For snapshot',()=>{
        render(<ArtistDetailsOptions {...props} />);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<ArtistDetailsOptions {...props} />);
        const cusImage1=screen.getByTestId('image1');
        const cusImage2=screen.getByTestId('image2');
        const cusImage3=screen.getByTestId('image3');
        expect(cusImage1.props.source).toEqual(props.ReelsOn);
        expect(cusImage2.props.source).toEqual(props.SongOff);
        expect(cusImage3.props.source).toEqual(props.GalleryOn);
    });
    it('handle onPress1 event',()=>{
        render(<ArtistDetailsOptions  {...props}/>);
        fireEvent.press(screen.getByTestId('image1'));
        expect(mockOnPress1).toHaveBeenCalled();
 
    });
    it('handle onPress2 event',()=>{
        render(<ArtistDetailsOptions  {...props}/>);   
        fireEvent.press(screen.getByTestId('image2'));
        expect(mockOnPress2).toHaveBeenCalled();
    });
    it('handle onPress3 event',()=>{
        render(<ArtistDetailsOptions  {...props}/>);
        fireEvent.press(screen.getByTestId('image3'));
        expect(mockOnPress3).toHaveBeenCalled();   
    });
    

});