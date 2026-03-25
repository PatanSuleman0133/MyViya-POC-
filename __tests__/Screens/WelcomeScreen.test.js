import React from "react";
import { render, screen,fireEvent } from "@testing-library/react-native";
import WelcomeScreen from "../../src/Screens/LoginScreens/WelcomeScreen";
import { Provider } from 'react-redux'
import store from "../../src/Saga/Store";
import { Welcome } from "../../src/Assets/ImagesURLS";


jest.mock('@react-navigation/native', () => ({
    useNavigation: () => ({
        navigate: mockNavigate,
    }),
}));
const mockNavigate = jest.fn();
describe('Welcome screen', () => {
    const renderComponent = () =>
        render(
            <Provider store={store}>
                <WelcomeScreen navigation={{ navigate: mockNavigate }} />
            </Provider>
        );
    beforeEach(() => {
        jest.clearAllMocks();
    });
    it('for snapshot', () => {
        renderComponent();
        expect(screen.toJSON()).toMatchSnapshot();
    });

    it('for image rendering', () => {
        renderComponent();
        expect(screen.getByTestId('welcome-image').props.source).toBe(Welcome);
    });
    it('while click should navigate',()=>{
        renderComponent();
        fireEvent.press(screen.getByTestId('welcome-image'));
        expect(mockNavigate).toHaveBeenCalledWith('Main');
    });
});
