import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import PhoneCard from "../../src/Components/PhoneCard";

const mockOnPress=jest.fn();
const props={
    text:"demo",
    onPress:mockOnPress,
};
describe('PhoneCard component',()=>{
    it('for snapshot',()=>{
        render(<PhoneCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<PhoneCard {...props}/>);
        expect(screen.getByText('demo')).toBeTruthy();
        expect(screen.getByTestId('phonecard-image')).toBeTruthy();
    });
    it('handle onpress',()=>{
        render(<PhoneCard {...props}/>);
        fireEvent.press(screen.getByTestId('phone-card'));
        expect(mockOnPress).toHaveBeenCalled();
    });
});