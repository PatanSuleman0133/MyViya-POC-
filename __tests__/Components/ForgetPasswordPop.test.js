import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import ForgetPasswordPop from "../../src/Components/ForgetPasswordPop";
import { Point } from "../../src/Assets/ImagesURLS";

const mockOnpress=jest.fn();
const props={
    image: { uri: 'https://example.com/reel-image.png' },
    message:'demo',
    btnName:'name',
    onPress:mockOnpress,
};
describe('ForgetPasswordPop component',()=>{
    it('for snapshot',()=>{
        render(<ForgetPasswordPop {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<ForgetPasswordPop {...props}/>);
        expect(screen.getByText('demo')).toBeTruthy();
        expect(screen.getByText('name')).toBeTruthy();
    });
    it('for rendering the image',()=>{
        render(<ForgetPasswordPop {...props}/>);
        const cusImage=screen.getByTestId('image');
        expect(cusImage.props.source).toEqual(props.image);
    });
    it('handle onPress event',()=>{
        render(<ForgetPasswordPop {...props}/>);
        fireEvent.press(screen.getByText('name'));
        expect(mockOnpress).toHaveBeenCalled();

    });
});