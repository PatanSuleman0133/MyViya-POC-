import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import ArtistDetailsReelCard from "../../src/Components/ArtistDetailsReelCard";
const mockOnPress = jest.fn();
const props = {
    image: { uri: 'https://example.com/reel-image.png' },
    onPress: mockOnPress,
};
describe('ArtistDetailsReelCard component', () => {
    it('for snapshot',()=>{
        render(<ArtistDetailsReelCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for Rendering', () => {
        render(<ArtistDetailsReelCard  {...props} />);
        const cusImage1 = screen.getByTestId('image1');
        const cusImage2 = screen.getByTestId('image2');
        const cusImage3= screen.getByTestId('image3');
        expect(cusImage1.props.source).toEqual(props.image);
        expect(cusImage2.props.source).toEqual(props.image);
        expect(cusImage3.props.source).toEqual(props.image);
    });
    it('handle onPress Event',()=>{
        render(<ArtistDetailsReelCard {...props}/>);
        fireEvent.press(screen.getByTestId('image1'));
        fireEvent.press(screen.getByTestId('image2'));
        fireEvent.press(screen.getByTestId('image3'));
        expect(mockOnPress).toHaveBeenCalled();
        expect(mockOnPress).toHaveBeenCalled();
        expect(mockOnPress).toHaveBeenCalled();
    });

});