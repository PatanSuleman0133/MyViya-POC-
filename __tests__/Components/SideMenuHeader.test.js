import React from "react";
import { render,screen } from "@testing-library/react-native";
import SideMenuHeader from "../../src/Components/SideMenuHeader";
import { Profile,ProfileBg } from "../../src/Assets/ImagesURLS";

describe('SideMenuHeader compoenent',()=>{
    it('for snapshot',()=>{
        render(<SideMenuHeader/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<SideMenuHeader/>);
        expect(screen.getByTestId('sidemenu-header')).toBeTruthy();
        expect(screen.getByText('Prepaid')).toBeTruthy();
        expect(screen.getByText('+592 - 6501012')).toBeTruthy();
    });
    it('for rendering image',()=>{
        render(<SideMenuHeader/>);
        expect(screen.getByTestId('menuheader-image1').props.source).toBe(ProfileBg);
        expect(screen.getByTestId('menuheader-image2').props.source).toBe(Profile);
    });
});