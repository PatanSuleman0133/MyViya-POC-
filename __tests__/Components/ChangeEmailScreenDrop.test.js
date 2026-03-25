import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import ChangeEmailScreenDrop from "../../src/Components/ChangeEmailScreenDrop";

const mockOnPress1 = jest.fn();
const mockOnPress2 = jest.fn();
const props = {
    text1: 'suleman',
    text2: 'khan',
    onPress1: mockOnPress1,
    onPress2: mockOnPress2,
};

describe('ChangeEmailScreenDrop component', () => {
    it('for snapshot',()=>{
        render(<ChangeEmailScreenDrop {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('For Rendering', () => {
        render(<ChangeEmailScreenDrop {...props}/>);
        expect(screen.getByText('suleman')).toBeTruthy();
        expect(screen.getByText('khan')).toBeTruthy();
    });
    it('handle onPress events',()=>{
        render(<ChangeEmailScreenDrop {...props}/>);
        fireEvent.press(screen.getByText('suleman'));
        fireEvent.press(screen.getByText('khan'));
        expect(mockOnPress1).toHaveBeenCalled();
        expect(mockOnPress2).toHaveBeenCalled();
    });

});