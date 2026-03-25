import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import LocalArtistSearchCard from "../../src/Components/LocalArtistSearchCard";


const mockImage = { uri: 'https://example.com/image.png' };
const mockOnpress=jest.fn();

describe('LocalArtistSearchCard Component', () => {
    it('for snapshot', () => {
        render(<LocalArtistSearchCard
            image={mockImage}
            placeholder="Search Artist"
            value=""
            onChangeText={mockOnpress} />);
        expect(screen.toJSON()).toMatchSnapshot();
    });

    it('renders correctly with all elements', () => {
        render(
            <LocalArtistSearchCard
                image={mockImage}
                placeholder="Search Artist"
                value=""
                onChangeText={mockOnpress}
            />
        );
        expect(screen.getByPlaceholderText('Search Artist')).toBeTruthy();
        const cusImage = screen.getByTestId('image');
        expect(cusImage.props.source).toEqual(mockImage);
    });

    it('updates text input value when onChangeText is called', () => {
        render(
            <LocalArtistSearchCard
                image={mockImage}
                placeholder="Search Artist"
                value="John"
                onChangeText={mockOnpress}
            />
        );
        const input = screen.getByPlaceholderText('Search Artist');
        fireEvent.changeText(input, 'Doe');
        expect(mockOnpress).toHaveBeenCalledWith('Doe');
    });

});
