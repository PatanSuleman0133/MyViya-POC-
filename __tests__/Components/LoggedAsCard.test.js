import React from "react";
import { render,screen } from "@testing-library/react-native";
import LoggedAsCard from "../../src/Components/LoggedAsCard";

describe('LoggedAsCard  component',()=>{
    it('for snapshot',()=>{
        render(<LoggedAsCard customerNumber={'123'}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<LoggedAsCard customerNumber={'123'}/>);
        expect(screen.getByText('Customer number:123')).toBeTruthy();
        expect(screen.getByText('Logged in as')).toBeTruthy();
    });
});