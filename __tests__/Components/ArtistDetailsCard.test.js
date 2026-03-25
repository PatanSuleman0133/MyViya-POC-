import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import ArtistDetailsCard from "../../src/Components/ArtistDetailsCard";

const mockOnPress = jest.fn();
const props = {
    image: { uri: 'https://example.com/artist.png' },
    name: 'Artist Name',
    fullname: 'Full Artist Name',
    hashTag1: '#Hashtag1',
    hashTag2: '#Hashtag2',
    body: 'Body text 1',
    body2: 'Body text 2',
    body3: 'Body text 3',
    body4: 'Body text 4',
    body5: 'Body text 5',
    onPress: mockOnPress,
};
describe('ArtistDetailsCard component', () => {
    it('For Snapshot', () => {
        render(<ArtistDetailsCard {...props} />);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('For Rendering', () => {
        render(<ArtistDetailsCard {...props} />);
        expect(screen.getByText('Full Artist Name')).toBeTruthy();
        expect(screen.getByText('Artist Name')).toBeTruthy();
        expect(screen.getByText('#Hashtag1')).toBeTruthy();
        expect(screen.getByText('#Hashtag2')).toBeTruthy();
        expect(screen.getByText('Body text 1')).toBeTruthy();
        expect(screen.getByText('Body text 2')).toBeTruthy();
        expect(screen.getByText('Body text 3')).toBeTruthy();
        expect(screen.getByText('Body text 4')).toBeTruthy();
        expect(screen.getByText('Body text 5')).toBeTruthy();
    });
    it('hnadle onPress Event', () => {
        render(<ArtistDetailsCard {...props} />);
        fireEvent.press(screen.getByText('#Hashtag1'));
        expect(mockOnPress).toHaveBeenCalled();
    });
    it('for Rendering the image', () => {
        render(<ArtistDetailsCard {...props} />);
        const artistImage = screen.getByTestId('cardimage');
        expect(artistImage.props.source).toEqual(props.image);

    });
});