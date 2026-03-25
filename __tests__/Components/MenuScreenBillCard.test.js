import React from "react";
import { fireEvent, render, screen } from "@testing-library/react-native";
import MenuScreenBillCard from "../../src/Components/MenuScreenBillCard";

const mockOnpress = jest.fn();
const props = {
    title: 'demo',
    cost: '23',
    services: 'sample',
    btnText: 'name',
    onPress: mockOnpress,
};
describe('MenuScreenBillCard component',()=>{
    it('for snapshot',()=>{
        render(<MenuScreenBillCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<MenuScreenBillCard {...props}/>);
        expect(screen.getByTestId('menuscreen-Billcard')).toBeTruthy();
        expect(screen.getByText('name')).toBeTruthy();
        expect(screen.getByText('demo')).toBeTruthy();
        expect(screen.getByText('23')).toBeTruthy();
        expect(screen.getByText('sample')).toBeTruthy();
    });
    it('handle onPress event',()=>{
        render(<MenuScreenBillCard {...props}/>);
        fireEvent.press(screen.getByText('name'));
        expect(mockOnpress).toHaveBeenCalled();
    });
});