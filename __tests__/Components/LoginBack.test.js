import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import LoginBack from "../../src/Components/LoginBack";
import { BackIcon } from "../../src/Assets/ImagesURLS";

const mockOnpress=jest.fn();

describe('LoginBack component',()=>{
    it('for snapshot',()=>{
        render(<LoginBack onPress={mockOnpress}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for image rendering',()=>{
        render(<LoginBack onPress={mockOnpress}/>);
        const cusImage=screen.getByTestId('cus-image');
        expect(cusImage.props.source).toBe(BackIcon);
    });
    it('handle onPress',()=>{
        render(<LoginBack onPress={mockOnpress}/>);
        fireEvent.press(screen.getByTestId('cus-button'));
        expect(mockOnpress).toHaveBeenCalled();
    });
});