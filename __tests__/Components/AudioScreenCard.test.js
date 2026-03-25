import React from "react";
import { render, screen } from "@testing-library/react-native";
import AudioScreenCard from "../../src/Components/AudioScreenCard";
import { MusicBG, MusicLogo } from "../../src/Assets/ImagesURLS";

const props = {
    MusicBG: { uri: 'https://example.com/reel-image.png' },
    MusicLogo: { uri: 'https://example.com/image1.png' },
}

describe('AudioScreenCard component', () => {
    it('for snapshot',()=>{
        render(<AudioScreenCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('For Image Rendering', () => {
        render(<AudioScreenCard {...props} />);
        const cusimage1 = screen.getByTestId('image1');
        const cusimage2 = screen.getByTestId('image2');
        expect(cusimage1.props.source).toEqual(props.MusicBG);
        expect(cusimage2.props.source).toEqual(props.MusicLogo);
    });
});