import React from "react";
import { render,screen } from "@testing-library/react-native";
import StoreLocationButton from "../../src/Components/StoreLocationButton";

const props={
    name:"demo",
    text:'sample',
};
describe('StoreLocationButton component',()=>{
    it('for snapshot',()=>{
        render(<StoreLocationButton {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<StoreLocationButton {...props}/>);
        expect(screen.getByText('demo')).toBeTruthy();
        expect(screen.getByTestId('storelocation-button')).toBeTruthy();
        expect(screen.getByText('sample')).toBeTruthy();
    });
});