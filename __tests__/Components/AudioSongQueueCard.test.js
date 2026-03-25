import React from "react";
import { render,screen } from "@testing-library/react-native";
import AudioSongQueueCard from "../../src/Components/AudioSongQueueCard";

const props={
    image: { uri: 'https://example.com/reel-image.png' },
    title:'suleman',
    ClockImage:{ uri: 'https://example.com/image1.png' },
};
describe('AudioSongQueueCard component',()=>{
    it('for snapshot',()=>{
        render(<AudioSongQueueCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<AudioSongQueueCard {...props}/>);
        const cusImage1=screen.getByTestId('image1');
        const cusImage2=screen.getByTestId('image2');
        expect(screen.getByText('15 mins')).toBeTruthy();
        expect(screen.getByText('suleman')).toBeTruthy();
        expect(cusImage1.props.source).toEqual(props.image);
        expect(cusImage2.props.source).toEqual(props.ClockImage);
    });
});