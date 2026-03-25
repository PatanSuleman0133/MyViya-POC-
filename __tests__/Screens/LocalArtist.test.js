import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import LocalArtist from "../../src/Screens/LocalScreens/LocalArtist";
import { Provider } from "react-redux";
import store from "../../src/Saga/Store";

jest.mock('@react-navigation/native', () => ({
    useNavigation: () => ({
        navigate: mockNavigate,
    }),
}));
const mockNavigate = jest.fn();

describe('LocalArtist screen', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });
    const renderComponent = () =>
        render(
            <Provider store={store}>
                <LocalArtist navigation={{ navigate: mockNavigate }} />
            </Provider>
        );
    it('for snapshot', () => {
        renderComponent();
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering', () => {
        renderComponent();
        expect(screen.getByTestId('local-artist')).toBeTruthy();
        expect(screen.getByPlaceholderText('Search by name')).toBeTruthy();
    });
    it('for rendering correct number of component', () => {
        renderComponent();
        const cards = screen.getAllByTestId('actor-card-container');
        expect(cards.length).toBe(7);
    });
    it('handle the onpress event', () => {
        renderComponent();
        fireEvent.press(screen.getByText('DJ Avalanche'));
        expect(mockNavigate).toHaveBeenCalledWith('ArtistDetails');
    });
});