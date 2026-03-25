import React from "react";
import { Provider } from "react-redux";
import { render, screen, fireEvent,waitFor } from "@testing-library/react-native";
import ForgotPassword from "../../src/Screens/LoginScreens/ForgotPassword";
import store from "../../src/Saga/Store";

jest.mock('@react-navigation/native', () => ({
    useNavigation: () => ({
        navigate: mockNavigate,
    }),
}));
const mockNavigate=jest.fn();

describe('ForgotPassword screen', () => {
    const renderComponent = () =>
        render(
            <Provider store={store}>
                <ForgotPassword navigation={{ navigate: jest.fn() }} />
            </Provider>
        );

    beforeEach(() => {
        jest.clearAllMocks();
    });
    it('for snapshot', () => {
        renderComponent();
        expect(screen.toJSON()).toMatchSnapshot();
    });

    it('for rendering',()=>{
        renderComponent();
        expect(screen.getByText('Forgot Your Password?')).toBeTruthy();
        expect(screen.getByText('Enter your registered User ID below to receive password reset instructions')).toBeTruthy();
        expect(screen.getByPlaceholderText('Enter User ID')).toBeTruthy();
        expect(screen.getByText('Reset Password')).toBeTruthy();
    });
    it('should show popup after valid user ID', async () => {
        renderComponent();
        fireEvent.changeText(screen.getByPlaceholderText('Enter User ID'), 'validUserID');
        fireEvent.press(screen.getByText('Reset Password'));

        await waitFor(() => {
            expect(screen.getByText('A email has been sent to your email ID Please check and follow the instructions to reset your password')).toBeTruthy();
        });

        expect(screen.getByTestId('forgot-pop')).toBeTruthy();
    });
});