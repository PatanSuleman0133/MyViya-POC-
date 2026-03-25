import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import RegisterSuccess from "../../src/Screens/RegisterScreens/RegisterSuccess";

const mockOnPress=jest.fn();
describe('RegisterSuccess screen',()=>{
    it('for snapshot', () => {
        render(<RegisterSuccess text={'demo'} onPress={mockOnPress}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<RegisterSuccess text={'demo'} onPress={mockOnPress} />);
        expect(screen.getByText('demo')).toBeTruthy();
        expect(screen.getByText('Okay')).toBeTruthy();
    });
    it('handle onpress event',()=>{
        render(<RegisterSuccess text={'demo'} onPress={mockOnPress}/>);
        fireEvent.press(screen.getByText('Okay'));
        expect(mockOnPress).toHaveBeenCalled();
    });
});