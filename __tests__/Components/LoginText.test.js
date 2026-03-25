import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import LoginText from "../../src/Components/LoginText";
import { eye,eyeOff } from "../../src/Assets/ImagesURLS";

const mockOnpress=jest.fn();
const props={
    placeholder:'demo',
    value:'khan',
    onChangeText:mockOnpress,
    password:true,
    image: { uri: 'https://example.com/image1.png' },
    errorColor:true,
};

describe('LoginText component',()=>{
    it('for snapshot',()=>{
        render(<LoginText {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<LoginText {...props}/>);
        expect(screen.getByPlaceholderText('demo')).toBeTruthy();
        const textInput=screen.getByPlaceholderText('demo');
        expect(textInput.props.value).toBe('khan');
        expect(screen.getByTestId('button')).toBeTruthy();
        expect(screen.getByTestId('eye-image').props.source).toBe(eye);
    });
    it('calls onChangeText when text changes', () => {
        render(
            <LoginText
                placeholder="Enter your email"
                value=""
                onChangeText={mockOnpress}
                image={{ uri: 'https://example.com/image1.png' }}
                password={false}
            />
        );
        const textInput = screen.getByPlaceholderText('Enter your email');
        fireEvent.changeText(textInput, 'new@example.com');
        expect(mockOnpress).toHaveBeenCalledWith('new@example.com');

    });
    it('for image rendering',()=>{
        render(<LoginText {...props}/>);
        const cusImage=screen.getByTestId('image');
        expect(cusImage.props.source).toEqual(props.image);
    });
    it('for rendering error color',()=>{
        render(<LoginText {...props}/>);
        const cusContainer=screen.getByTestId('container');
        expect(cusContainer).toHaveStyle({ borderColor: 'red' });
    });
    it('toggles password visibility when the eye icon is pressed', () => {
        const { getByTestId, queryByTestId } = render(
            <LoginText
                placeholder="Enter your password"
                value=""
                onChangeText={jest.fn()}
                image={{ uri: 'https://example.com/image.png' }}
                password={true}
                errorColor={false}
            />
        );
    
        expect(getByTestId('eye-image')).toBeTruthy();
        expect(queryByTestId('eyeoff-image')).toBeNull();
    
        const toggleButton = getByTestId('button');
    
        fireEvent.press(toggleButton);
    
        expect(getByTestId('eyeoff-image')).toBeTruthy();
        expect(queryByTestId('eye-image')).toBeNull();
    
        fireEvent.press(toggleButton);
    
        expect(getByTestId('eye-image')).toBeTruthy();
        expect(queryByTestId('eyeoff-image')).toBeNull();
    });
    
});