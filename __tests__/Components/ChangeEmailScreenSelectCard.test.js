import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import ChangeEmailScreenSelectCard from "../../src/Components/ChangeEmailScreenSelectCard";

const mockOnpress = jest.fn();
const mockOnpress1 = jest.fn();
const mockOnpress2 = jest.fn();


const props = {
    drop: true,
    image: { uri: 'https://example.com/reel-image.png' },
    onPress: mockOnpress,
    onPress1: mockOnpress1,
    onPress2: mockOnpress2,
};

describe('ChangeEmailScreenSelectCard component', () => {
    it('for snapshot',()=>{
        render(<ChangeEmailScreenSelectCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering', () => {
        render(<ChangeEmailScreenSelectCard {...props} />);
        expect(screen.getByText('Select')).toBeTruthy();
        expect(screen.getByText('Select email you wish to change')).toBeTruthy();
        expect(screen.getByText('Primary email ID')).toBeTruthy();
        expect(screen.getByText('Secondary email ID')).toBeTruthy();
    });
    it('handle onPress event', () => {
        render(<ChangeEmailScreenSelectCard {...props} />);
        fireEvent.press(screen.getByText('Primary email ID'));
        fireEvent.press(screen.getByText('Secondary email ID'));
        expect(mockOnpress1).toHaveBeenCalled();
        expect(mockOnpress2).toHaveBeenCalled();
    });
});