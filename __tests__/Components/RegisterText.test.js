import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import RegisterText from "../../src/Components/RegisterText";


const mockOnchangetext = jest.fn();
const mockOnpress=jest.fn();
const props = {
    name: "demo",
    star: true,
    onChangeText: mockOnchangetext,
    placeholder: 'enter',
    password: true,
    errorColor: true,
    editable: true,
};
describe('RegisterText component', () => {
    it('for snapshot',()=>{
        render(<RegisterText {...props} value={'khan'}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering', () => {
        render(<RegisterText {...props} value={'khan'}/>);
        expect(screen.getByTestId('register-text')).toBeTruthy();
        expect(screen.getByText('*')).toBeTruthy();
        expect(screen.getByText('demo')).toBeTruthy();
        expect(screen.getByPlaceholderText('enter')).toBeTruthy();
        expect(screen.getByPlaceholderText('enter').props.value).toBe('khan');
    });
    it('for error color rendering',()=>{
        render(<RegisterText {...props} value={''}/>);
        const cusContainer=screen.getByTestId('registertext-card');
        expect(cusContainer).toHaveStyle({borderColor:"red"});
    });
    it('toggles password visibility when the eye icon is pressed', () => {
        render(<RegisterText {...props} value={''}/>);

    
        expect(screen.getByTestId('register-eye')).toBeTruthy();
        expect(screen.queryByTestId('register-eyeoff')).toBeNull();
    
        const toggleButton = screen.getByTestId('registertest-button');
    
        fireEvent.press(toggleButton);
    
        expect(screen.getByTestId('register-eyeoff')).toBeTruthy();
        expect(screen.queryByTestId('register-eye')).toBeNull();
    
        fireEvent.press(toggleButton);
    
        expect(screen.getByTestId('register-eye')).toBeTruthy();
        expect(screen.queryByTestId('register-eyeoff')).toBeNull();
    });
    it('calls onChangeText when text changes', () => {
        render(<RegisterText {...props} value={''}/>);
        const textInput = screen.getByPlaceholderText('enter');
        fireEvent.changeText(textInput, 'new@example.com');
        expect(mockOnchangetext).toHaveBeenCalledWith('new@example.com');
    });
    it('renders input as editable when "editable" prop is true', () => {
        render(<RegisterText {...props} value={''}/>);

        const input = screen.getByPlaceholderText('enter');

        expect(input.props.editable).toBe(true);
    });
    
});