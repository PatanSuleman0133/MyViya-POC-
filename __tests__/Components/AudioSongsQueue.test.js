import React from "react";
import { render, screen } from "@testing-library/react-native";
import AudioSongsQueue from "../../src/Components/AudioSongsQueue";
const props = {
    SongQueueImage: { uri: 'https://example.com/reel-image.png' },
    Clock: { uri: 'https://example.com/image1.png' },
    title: 'suleman',
};
describe('AudioSongsQueue component',()=>{
    it('for snapshot',()=>{
        render(<AudioSongsQueue {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();

    });
    it('for Rendering',()=>{
        render(<AudioSongsQueue {...props}/>);
        expect(screen.getByText('Playing from')).toBeTruthy();
        expect(screen.getByText('Your Queue')).toBeTruthy();
    });
});