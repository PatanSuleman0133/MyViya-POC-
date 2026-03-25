import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import RegisterButton from "../../src/Components/RegisterButton";

const mockOnPress=jest.fn();
describe('RegisterButton component',()=>{
    it('for snapshot',()=>{
        render(<RegisterButton name={'demo'} onPress={mockOnPress}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<RegisterButton name={'demo'} onPress={mockOnPress}/>);
        expect(screen.getByTestId('register-button')).toBeTruthy();
        expect(screen.getByText('demo')).toBeTruthy();
    });
    it('handle onPress',()=>{
        render(<RegisterButton name={'demo'} onPress={mockOnPress}/>);
        fireEvent.press(screen.getByText('demo'));
        expect(mockOnPress).toHaveBeenCalled();
    });
});