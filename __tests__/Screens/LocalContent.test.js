import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import LocalContent from "../../src/Screens/LocalScreens/LocalContent";
import { Provider } from "react-redux";
import store from "../../src/Saga/Store";

jest.mock('@react-navigation/native', () => ({
    useNavigation: () => ({
        navigate: mockNavigate,
    }),
}));
const mockNavigate = jest.fn();

describe('LocalContent screen', () => {
    const renderComponent = () =>
        render(
            <Provider store={store}>
                <LocalContent navigation={{ navigate: mockNavigate }} />
            </Provider>
        );
    beforeEach(() => {
        jest.clearAllMocks();
    });
    it('for snapshot',()=>{
        renderComponent();
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        renderComponent();
        expect(screen.getByTestId('local-content')).toBeTruthy();
    });
    it('for renderimg correct number of component',()=>{
        renderComponent();
        const cards=screen.getAllByTestId('button');
        expect(cards.length).toBe(3);
    });
    it('handle onpress event',()=>{
        renderComponent();
        fireEvent.press(screen.getByText('Local Artist'));
        expect(mockNavigate).toHaveBeenCalledWith('LocalArtist');
    });
});