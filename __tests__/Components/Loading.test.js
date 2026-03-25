import React from "react";
import { render,screen } from "@testing-library/react-native";
import Loading from "../../src/Components/Loading";

describe('Loading component',()=>{
    it('for snapshot',()=>{
        render(<Loading/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<Loading/>);
        expect(screen.getByTestId('loading-indicator')).toBeTruthy();
    });
});