import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import ArtistDetailsMusicCard from "../../src/Components/ArtistDetailsMusicCard";

const mockOnPress = jest.fn();
const props = {
    image: { uri: 'https://example.com/artist.png' },
    text: 'suleman',
    onPress: mockOnPress,
};
describe('ArtistDetailsMusicCard component', () => {
    it('for snapshot',()=>{
        render(<ArtistDetailsMusicCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('For rendering',()=>{
        render(<ArtistDetailsMusicCard {...props}/>);
        expect(screen.getByText('suleman')).toBeTruthy();
        const image =screen.getByTestId('image');
        expect(image.props.source).toEqual(props.image);
    });
    it('handle onPress event',()=>{
        render(<ArtistDetailsMusicCard {...props}/>);
        fireEvent.press(screen.getByTestId('button'));
        expect(mockOnPress).toHaveBeenCalled();
    });

});