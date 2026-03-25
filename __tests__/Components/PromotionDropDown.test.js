import React from "react";
import { render, screen } from "@testing-library/react-native";
import PromotionDropDown from "../../src/Components/PromotionDropDown";

const props = {
    text1: "demo",
    text2: "sample",
    text3: 'free',
};
describe('PromotionDropDown component', () => {
    it('for snapshot',()=>{
        render(<PromotionDropDown {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<PromotionDropDown {...props}/>);
        expect(screen.getByTestId('promotion-dropdown')).toBeTruthy();
        expect(screen.getByText('demo')).toBeTruthy();
        expect(screen.getByText('sample')).toBeTruthy();
        expect(screen.getByText('free')).toBeTruthy();
    });

});