import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import HeaderLeftIcon from "../../src/Components/HeaderLeftIcon";

const mockOnpress=jest.fn();
const props={
    image1: { uri: 'https://example.com/image1.png' },
    image2:{ uri: 'https://example.com/image2.png' },
    onPress:mockOnpress,
};
describe('HeaderLeftIcon component',()=>{
    it('for snapshot',()=>{
        render(<HeaderLeftIcon {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for image rendering',()=>{
        render(<HeaderLeftIcon {...props}/>);
        const cusImage1=screen.getByTestId('image1');
        const cusImage2=screen.getByTestId('image2');

        expect(cusImage1.props.source).toEqual(props.image1);
        expect(cusImage2.props.source).toEqual(props.image2);
    });
    it('handle onPreess',()=>{
        render(<HeaderLeftIcon {...props}/>);
        fireEvent.press(screen.getByTestId('image1'));
        expect(mockOnpress).toHaveBeenCalled();
    });
});
