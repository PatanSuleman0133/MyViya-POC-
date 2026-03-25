import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import StoreLocationMiniCard from "../../src/Components/StoreLocationMiniCard";

const mockOnPress=jest.fn();
const props={
    near:true,
    miles:'miles',
    onPress:mockOnPress,
    status:'approve',
};

describe('StoreLocationMiniCard component',()=>{
    it('for snapshot',()=>{
        render(<StoreLocationMiniCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<StoreLocationMiniCard {...props}/>);
        expect(screen.getByTestId('storelocation-minicard')).toBeTruthy();
        expect(screen.getByText('Nearest')).toBeTruthy();
        expect(screen.getByText('miles')).toBeTruthy();
        expect(screen.getByText('ST. CROIX')).toBeTruthy();
        expect(screen.getByText('approve')).toBeTruthy();
        expect(screen.getByText('Telecommunications service provider')).toBeTruthy();
    });
    it('handle onPress',()=>{
        render(<StoreLocationMiniCard {...props}/>);
        fireEvent.press(screen.getByTestId('storelocation-minicard'));
        expect(mockOnPress).toHaveBeenCalled();
    });
});