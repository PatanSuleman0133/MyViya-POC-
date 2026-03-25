import React from "react";
import { render,screen } from "@testing-library/react-native";
import SideMenuTitle from "../../src/Components/SideMenuTitle";

describe('SideMenuTitle component',()=>{
    it('for snapshot',()=>{
        render(<SideMenuTitle text={'demo'}/>);
        expect(screen.toJSON()).toMatchSnapshot()
    });
    it('for rendering',()=>{
        render(<SideMenuTitle text={'demo'}/>);
        expect(screen.getByText('demo')).toBeTruthy();
        expect(screen.getByTestId('sidemenu-title')).toBeTruthy();
    });
});