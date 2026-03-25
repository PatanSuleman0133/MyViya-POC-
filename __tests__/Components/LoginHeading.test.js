import React from "react";
import { render,screen } from "@testing-library/react-native";
import LoginHeading from "../../src/Components/LoginHeading";
import { LoginFrame } from "../../src/Assets/ImagesURLS";

describe('LoginHeading component',()=>{
    it('for snapshot',()=>{
        render(<LoginHeading/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for image rendering',()=>{
        render(<LoginHeading/>);
        const cusImage=screen.getByTestId('head-image');
        expect(cusImage.props.source).toBe(LoginFrame);
    });
});