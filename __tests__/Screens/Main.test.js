import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import Main from "../../src/Screens/Main";
import { Provider } from "react-redux";
import store from "../../src/Saga/Store";


jest.mock('@react-navigation/native', () => ({
    useNavigation: jest.fn(() => ({
        navigate: jest.fn(),
    })),
}));
const mockNavigate=jest.fn();


describe('Main screen', () => {
    const renderComponent = () =>
        render(
            <Provider store={store}>
                <Main navigation={{ navigate: mockNavigate }} />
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
        expect(screen.getByText('Choose your Option')).toBeTruthy();
        expect(screen.getByText('Pay by Phone')).toBeTruthy();
        expect(screen.getByText('Prepaid Top Up')).toBeTruthy();
        expect(screen.getByText('Choose your Option')).toBeTruthy();
        expect(screen.getByTestId('main-logo')).toBeTruthy();
    });
    it('should navigate to Register1',()=>{
        renderComponent();
        fireEvent.press(screen.getByTestId('Home-animee'));
        expect(mockNavigate).toHaveBeenCalledWith('Register1');
    });
    it('should navigate to Local content',()=>{
        renderComponent();
        fireEvent.press(screen.getByTestId('live-tv-card'));
        expect(mockNavigate).toHaveBeenCalledWith('LocalContent');
    });
    it('should navigate to help section',()=>{
        renderComponent();
        fireEvent.press(screen.getByTestId('terms-help'));
        expect(mockNavigate).toHaveBeenCalledWith('HelpSection');
    });
    it('should navigate to Local events',()=>{
        renderComponent();
        fireEvent.press(screen.getByTestId('button'));
        expect(mockNavigate).toHaveBeenCalledWith('LocalEvents');
    });
    it('should navigate to Login',()=>{
        renderComponent();
        fireEvent.press(screen.getByTestId('frame-button'));
        expect(mockNavigate).toHaveBeenCalledWith('Login');
    });
    it('should navigate to Liveevents',()=>{
        renderComponent();
        fireEvent.press(screen.getByTestId('cus-button'));
        expect(mockNavigate).toHaveBeenCalledWith('LiveEvents');
    });

});