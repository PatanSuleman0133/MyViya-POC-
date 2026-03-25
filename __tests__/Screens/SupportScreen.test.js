import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import SupportScreen from "../../src/Screens/HelpSectionScreens/SupportScreen";
import { Provider } from "react-redux";
import store from "../../src/Saga/Store";

describe('SupportScreen screen',()=>{
    const renderComponent=()=>
        render(
            <Provider store={store}>
                <SupportScreen/>
            </Provider>
        );
    it('for snapshot',()=>{
        renderComponent();
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for render',()=>{
        renderComponent();
        expect(screen.getByTestId('support-screen')).toBeTruthy();
    });
    it('for image render',()=>{
        renderComponent();
        expect(screen.getByText('How to videos')).toBeTruthy();
        expect(screen.getByText('Ways to pay')).toBeTruthy();
        expect(screen.getByText('Where to topup')).toBeTruthy();
    });
});