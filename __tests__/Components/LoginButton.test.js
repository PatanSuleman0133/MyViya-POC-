import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import LoginButton from "../../src/Components/LoginButton";

const mockOnpress=jest.fn();
const props={
    name:'sample',
    onPress:mockOnpress,
}

describe('LoginButton component',()=>{
    it('for snapshot',()=>{
        render(<LoginButton {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<LoginButton {...props}/>);
        expect(screen.getByText('sample')).toBeTruthy();
    });
    it('handle onPress',()=>{
        render(<LoginButton {...props}/>);
        fireEvent.press(screen.getByTestId('login-button'));
        expect(mockOnpress).toHaveBeenCalled();
    });
});