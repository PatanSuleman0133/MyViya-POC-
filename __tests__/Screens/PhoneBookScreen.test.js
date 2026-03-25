import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import PhoneBookScreen from "../../src/Screens/HelpSectionScreens/PhoneBookScreen";
import { Provider } from "react-redux";
import store from "../../src/Saga/Store";
import { PhoneBookTrack,PhoneBookImage } from "../../src/Assets/ImagesURLS";


describe('PhoneBookScreen screen',()=>{
    const renderComponent=()=>
    render(
        <Provider store={store}>
            <PhoneBookScreen/>
        </Provider>
    );
    it('for snap shot',()=>{
        renderComponent();
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        renderComponent();
        expect(screen.getByTestId('phone-book')).toBeTruthy();
        expect(screen.getByTestId('phonebook-image')).toBeTruthy();
        expect(screen.getByTestId('phonebook-track')).toBeTruthy();
    });
    it('for image rendering',()=>{
        renderComponent();
        expect(screen.getByTestId('phonebook-image').props.source).toBe(PhoneBookImage);
        expect(screen.getByTestId('phonebook-track').props.source).toBe(PhoneBookTrack);
    });
    
});