import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import LoginBanner from "../../src/Components/LoginBanner";

const mockOnpress1=jest.fn();
const mockOnpress2=jest.fn();
const props={
    Banner: { uri: 'https://example.com/image1.png' },
    Close: { uri: 'https://example.com/image2.png' },
    onPress1:mockOnpress1,
    onPress2:mockOnpress2,
};
describe('LoginBanner component',()=>{
    it('for snapshot',()=>{
        render(<LoginBanner {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for image rendering',()=>{
        render(<LoginBanner {...props}/>);
        const cusImage1=screen.getByTestId('banner1');
        const cusImage2=screen.getByTestId('banner2');
        expect(cusImage1.props.source).toEqual(props.Close);
        expect(cusImage2.props.source).toEqual(props.Banner);
    });
    it('handle onPress',()=>{
        render(<LoginBanner {...props}/>);
        fireEvent.press(screen.getByTestId('banner1'));
        fireEvent.press(screen.getByTestId('banner2'));

        expect(mockOnpress1).toHaveBeenCalled();
        expect(mockOnpress2).toHaveBeenCalled();
    });
});