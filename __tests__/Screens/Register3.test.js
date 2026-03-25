import React from 'react';
import { render, fireEvent, screen, waitFor } from '@testing-library/react-native'; // Add render, fireEvent, screen, waitFor here
import { Provider } from 'react-redux';
import store from '../../src/Saga/Store';
import Register3 from '../../src/Screens/RegisterScreens/Register3';

const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => ({
    useNavigation: () => ({
        navigate: mockNavigate,
    }),
}));

describe('Register3 screen', () => {
    const renderComponent = () =>
        render(
            <Provider store={store}>
                <Register3 navigation={{ navigate: mockNavigate }} />
            </Provider>
        );

    beforeEach(() => {
        jest.clearAllMocks();
    });
    it('for snapshot', () => {
        renderComponent();
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('renders the component correctly', () => {
        renderComponent();

        expect(screen.getByTestId('track-image')).toBeTruthy();
        expect(screen.getByPlaceholderText('Enter Security Question')).toBeTruthy();
        expect(screen.getByPlaceholderText('Enter Security Answer')).toBeTruthy();
        expect(screen.getByText('Submit')).toBeTruthy();
    });
    it('for image rendering', () => {
        renderComponent();
        const textInputs = screen.getAllByTestId('track-image');
        expect(textInputs.length).toBe(1);
    });
    it('for button rendering', () => {
        renderComponent();
        const textInputs = screen.getAllByTestId('register-button');
        expect(textInputs.length).toBe(1);
    });
    it('for onpress event', () => {
        renderComponent();
        const nextButton = screen.getByTestId('register-button');
        fireEvent.press(nextButton);
        expect(mockNavigate).not.toHaveBeenCalled();
    });
    it('should not navigate to login on invalid input', async () => {
        renderComponent();

        fireEvent.changeText(screen.getByPlaceholderText('Enter Security Question'), '');
        fireEvent.changeText(screen.getByPlaceholderText('Enter Security Answer'), '12345');
        fireEvent.press(screen.getByTestId('register-button'));

        expect(mockNavigate).not.toHaveBeenCalled();
    });
    it('should handle button press correctly', () => {
        renderComponent();
        const nextButton = screen.getByTestId('register-button');
        fireEvent.press(nextButton);
        expect(mockNavigate).not.toHaveBeenCalled();
    });
   
});
