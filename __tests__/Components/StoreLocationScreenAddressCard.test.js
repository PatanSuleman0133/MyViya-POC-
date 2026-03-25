import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import StoreLocationScreenAddressCard from "../../src/Components/StoreLocationScreenAddressCard";
import { Close } from "../../src/Assets/ImagesURLS";

const mockOnPress=jest.fn();
describe('StoreLocationScreenAddressCard component',()=>{
    it('for snapshot',()=>{
        render(<StoreLocationScreenAddressCard onPress={mockOnPress}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<StoreLocationScreenAddressCard onPress={mockOnPress}/>);
        expect(screen.getByTestId('storelocation-minicard')).toBeTruthy();
        expect(screen.getByText('Address')).toBeTruthy();
        expect(screen.getByText('Tutu Park, 4611 Tutu Park #200')).toBeTruthy();
        expect(screen.getByTestId('storelocation-button')).toBeTruthy();
    });
    it('for image rendering',()=>{
        render(<StoreLocationScreenAddressCard onPress={mockOnPress}/>);
        expect(screen.getByTestId('addresscard-image').props.source).toBe(Close);
    });
    it('handle onPress',()=>{
        render(<StoreLocationScreenAddressCard onPress={mockOnPress}/>);
        fireEvent.press(screen.getByTestId('addresscard-image'));
        expect(mockOnPress).toHaveBeenCalled();
    });
});