import React from "react";
import { render,screen } from "@testing-library/react-native";
import ArtistImageScreen from "../../src/Screens/LocalScreens/ArtistImageScreen";
import { Provider } from "react-redux";
import store from "../../src/Saga/Store";
import { GalleryImage } from "../../src/Assets/ImagesURLS";


describe('ArtistImageScreen screen',()=>{
    const renderComponent=()=>
        render(
            <Provider store={store}>
                <ArtistImageScreen/>
            </Provider>
        );
    it('for snapshot',()=>{
        renderComponent();
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        renderComponent();
        expect(screen.getByTestId('image-screen')).toBeTruthy();
    });
});