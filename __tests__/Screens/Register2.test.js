import React from "react";
import auth from '@react-native-firebase/auth';
import { useDispatch } from 'react-redux';
import store from "../../src/Saga/Store";
import { Provider } from "react-redux";
import { render, screen, fireEvent } from "@testing-library/react-native";
import Register2 from "../../src/Screens/RegisterScreens/Register2";


const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => ({
    useNavigation: () => ({
        navigate: mockNavigate,
    }),
}));
jest.mock('react-redux', () => ({
    useDispatch: jest.fn(),
}));

jest.mock('@react-native-firebase/auth', () => ({
    auth: jest.fn(() => ({
        createUserWithEmailAndPassword: jest.fn(),
    })),
}));

describe('Register2 component', () => {
    const mockDispatch = jest.fn();
    const mockNavigate = jest.fn();

    beforeEach(() => {
        useDispatch.mockReturnValue(mockDispatch);
        jest.clearAllMocks();
    });
    const routeParams = {
        params: {
            user: 'TestUser',
            customerNumber: '12345',
            statementCode: '67890',
            email: 'test@example.com',
            secondaryEmail: 'secondary@example.com',
            contact: '1234567890',
            firstName: 'John',
            lastName: 'Doe',
        },
    };
    const renderComponent = () =>
        render(
                <Register2 route={routeParams} navigation={{ navigate: mockNavigate }} />
        );

    it('for snapshot', () => {
        renderComponent();
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('renders the component correctly', () => {
        renderComponent();
        expect(screen.getByText('User ID')).toBeTruthy();
        expect(screen.getByText('New password')).toBeTruthy();
        expect(screen.getByText('Confirm new password')).toBeTruthy();
        expect(screen.getByText('Password must contain at least 8 characters, 1 numeric and 1 uppercase')).toBeTruthy();
        expect(screen.getByText('Next')).toBeTruthy();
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
    it('renders the correct number of text inputs', () => {
        renderComponent();
        const textInputs = screen.getAllByTestId('register-text');
        expect(textInputs.length).toBe(3);
    });
});