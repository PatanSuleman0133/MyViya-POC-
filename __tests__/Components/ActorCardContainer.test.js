import React from "react";
import { render,screen } from "@testing-library/react-native";
import ActorCardContainer from "../../src/Components/ActorCardContainer";

describe('ActorCardContainer componeht',()=>{
    const mockOnPress1=jest.fn();
    const props={
        image1: { uri: 'https://example.com/image1.png' },
        name1: 'Actor 1',
        image2: { uri: 'https://example.com/image2.png' },
        name2: 'Actor 2',
        image3: { uri: 'https://example.com/image3.png' },
        name3: 'Actor 3',
        onPress1: mockOnPress1,
    };
    it('For Snapshot',()=>{
        render(<ActorCardContainer {...props} />);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('renders correctly with props',()=>{
        render(<ActorCardContainer {...props} />);
        expect(screen.getByText('Actor 1')).toBeTruthy();
        expect(screen.getByText('Actor 2')).toBeTruthy();
        expect(screen.getByText('Actor 3')).toBeTruthy();
    });
}); 