import React from "react";
import { render,screen } from "@testing-library/react-native";
import SpeedTestScreen from "../../src/Screens/SideMenuScreens/SpeedTestScreen";


describe('SpeedTestScreen screen',()=>{
    it('for snapshot',()=>{
        render(<SpeedTestScreen/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<SpeedTestScreen/>);
        expect(screen.getByTestId('speed-test')).toBeTruthy();
        expect(screen.getByTestId('progress-card')).toBeTruthy();
    });
});