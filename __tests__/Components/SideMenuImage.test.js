import React from "react";
import { render,screen } from "@testing-library/react-native";
import SideMenuImage from "../../src/Components/SideMenuImage";

describe('SideMenuImage component',()=>{
    const cusImage={ uri: 'https://example.com/image.png' };
    it('for snapshot',()=>{
        render(<SideMenuImage image={cusImage}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for image rendering',()=>{
        render(<SideMenuImage image={cusImage}/>);
        expect(screen.getByTestId('sidemenu-image').props.source).toBe(cusImage);
        expect(screen.getByTestId('sidemenuimage')).toBeTruthy();
    });
});