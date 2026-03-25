import React from "react";
import { render,screen } from "@testing-library/react-native";
import TrackImage from "../../src/Components/TrackImage";

const cusImage={ uri: 'https://example.com/image1.png' };
describe('TrackImage component',()=>{
    it('for snapshot',()=>{
        render(<TrackImage path={cusImage}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for image rendering',()=>{
        render(<TrackImage path={cusImage}/>);
        expect(screen.getByTestId('track-image').props.source).toBe(cusImage);
    });
});