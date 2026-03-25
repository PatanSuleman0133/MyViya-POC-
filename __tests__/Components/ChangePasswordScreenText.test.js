import React from "react";
import { render,screen } from "@testing-library/react-native";
import ChangePasswordScreenText from "../../src/Components/ChangePasswordScreenText";

describe('ChangePasswordScreenText component',()=>{
    it('for snapshot',()=>{
        render(<ChangePasswordScreenText/>);
        expect(screen.toJSON()).toMatchSnapshot();

    });
    it('for rendering',()=>{
        render(<ChangePasswordScreenText/>);
        expect(screen.getByText('Just change your password once for security reasons, and you will be all set to start using Viya')).toBeTruthy();
    });
});