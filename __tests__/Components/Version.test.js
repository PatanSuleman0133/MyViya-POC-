import React from "react";
import { render,screen } from "@testing-library/react-native";
import Version from "../../src/Components/Version";

describe('Version component',()=>{
    it('for snapshot',()=>{
        render(<Version/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<Version/>);
        expect(screen.getByTestId('version')).toBeTruthy();
        expect(screen.getByText('Version 2.0')).toBeTruthy();
    });
});