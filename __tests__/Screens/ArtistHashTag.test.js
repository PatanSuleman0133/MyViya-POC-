import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import store from "../../src/Saga/Store";
import { Provider } from "react-redux";
import { useDispatch } from "react-redux";
import ArtistHashTag from "../../src/Screens/LocalScreens/ArtistHashTag";

jest.mock("@react-navigation/native", () => ({
    useNavigation: () => ({
        navigate: mockNavigate,
    }),
}));

const mockNavigate = jest.fn();

describe('ArtistHashTag screen',()=>{
    beforeEach(() => {
        jest.clearAllMocks();
    });
    const renderComponent=()=>
        render(
            <Provider store={store}>
                <ArtistHashTag navigation={{navigate:mockNavigate}}/>
            </Provider>
        );
    it('for rendering',()=>{
        renderComponent();
        expect(screen.getByTestId('hash-tag')).toBeTruthy();
        expect(screen.getByText('Results of')).toBeTruthy();
        expect(screen.getByText('Results of')).toBeTruthy();
        const cards=screen.getAllByTestId('artist-reel');
        expect(cards.length).toBe(6);
    });
    it('should navigate to other screen',()=>{
        renderComponent();
        const cards=screen.getAllByTestId('artist-reel');
        fireEvent.press(cards[0]);
        fireEvent.press(cards[1]);
        fireEvent.press(cards[2]);
        fireEvent.press(cards[3]);
        fireEvent.press(cards[4]);
        fireEvent.press(cards[5]);
        expect(mockNavigate).toHaveBeenCalledWith('ReelScreen');
        expect(mockNavigate).toHaveBeenCalledWith('ReelScreen');
        expect(mockNavigate).toHaveBeenCalledWith('ReelScreen');
        expect(mockNavigate).toHaveBeenCalledWith('ReelScreen');
        expect(mockNavigate).toHaveBeenCalledWith('ReelScreen');
        expect(mockNavigate).toHaveBeenCalledWith('ReelScreen');
    });
});