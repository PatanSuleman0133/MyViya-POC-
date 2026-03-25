import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import HeaderRightIcon from "../../src/Components/HeaderRightIcon";

const mockOnpress=jest.fn();
const props={
    image: { uri: 'https://example.com/image1.png' },
    onPress:mockOnpress,
}
describe('HeaderRightIcon component',()=>{
    it('for snapshot',()=>{
        render(<HeaderRightIcon {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for image rendering',()=>{
        render(<HeaderRightIcon {...props}/>);
        const cusImage=screen.getByTestId('image');
        expect(cusImage.props.source).toEqual(props.image);
    });
    it('handle onPress',()=>{
        render(<HeaderRightIcon {...props}/>);
        fireEvent.press(screen.getByTestId('image'));
        expect(mockOnpress).toHaveBeenCalled();
    });
});