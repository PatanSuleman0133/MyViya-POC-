import React from 'react';
import { render, fireEvent, screen, waitFor } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import store from '../../src/Saga/Store';
import auth from '@react-native-firebase/auth';
import Login2 from '../../src/Screens/LoginScreens/Login2';
import { CheckBox } from '../../src/Assets/ImagesURLS';


jest.mock('@react-native-firebase/auth', () => ({
    signInWithEmailAndPassword: jest.fn(),
}));

jest.mock('react-redux', () => ({
    useDispatch: jest.fn(),
}));

const mockNavigate = jest.fn();
const mockDispatch = jest.fn();

jest.mock('react-redux', () => ({
    useDispatch: () => mockDispatch,
}));

jest.mock('@react-navigation/native', () => ({
    useNavigation: () => ({
        navigate: mockNavigate,
    }),
}));

describe('Login2 screen',()=>{
    const renderComponent = () =>
        render(
            <Login2 navigation={{ navigate: mockNavigate }} />
        );

    beforeEach(() => {
        jest.clearAllMocks();
    });
    it('for snapshot', () => {
        renderComponent();
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('should render the login screen correctly', () => {
        renderComponent();

        expect(screen.getByPlaceholderText('Email or User ID')).toBeTruthy();
        expect(screen.getByPlaceholderText('Password')).toBeTruthy();
        expect(screen.getByText('Sign In')).toBeTruthy();
        expect(screen.getByText('Keep me logged in')).toBeTruthy();
        expect(screen.getByText('Terms & Conditions')).toBeTruthy();
        expect(screen.getByText('New user ? Register')).toBeTruthy();
    });
    it('for images rendering',()=>{
        renderComponent();
        expect(screen.getByTestId('login-checkbox').props.source).toBe(CheckBox)
    }); 
    it('should navigate to Register1 screen on click Register', () => {
        renderComponent();

        fireEvent.press(screen.getByText('New user ? Register'));

        expect(mockNavigate).toHaveBeenCalledWith('Register1');
    });
    it('should navigate to forgot password screen',()=>{
        renderComponent();
        fireEvent.press(screen.getByText('Forgot password?'));
        expect(mockNavigate).toHaveBeenCalledWith('ForgotPassword');
    });
    it('for render correct number of components',()=>{
        renderComponent();
        const head=screen.getAllByTestId('head-image');
        const texts=screen.getAllByTestId('container');
       
        expect(head.length).toBe(1);
        expect(texts.length).toBe(2);
    });
    it('should handle login with invalid email', async () => {
        renderComponent();

        fireEvent.changeText(screen.getByPlaceholderText('Email or User ID'), 'invalid-email');
        fireEvent.changeText(screen.getByPlaceholderText('Password'), 'validpassword');
        fireEvent.press(screen.getByText('Sign In'));

        await waitFor(() => expect(screen.getByText('Please enter a valid email')).toBeTruthy());
    });
    it('should handle empty email and password fields', async () => {
        renderComponent();

        fireEvent.press(screen.getByText('Sign In'));

        await waitFor(() => {
            expect(screen.getByText('Please enter a valid email')).toBeTruthy();
        });
    });

    it('should handle login with invalid email', async () => {
        renderComponent();

        fireEvent.changeText(screen.getByPlaceholderText('Email or User ID'), 'invalid-email');
        fireEvent.changeText(screen.getByPlaceholderText('Password'), 'validpassword');
        fireEvent.press(screen.getByText('Sign In'));

        await waitFor(() => expect(screen.getByText('Please enter a valid email')).toBeTruthy());
    });

    it('should show error styles when fields have errors', async () => {
        renderComponent();
    
        fireEvent.press(screen.getByText('Sign In'));
    
        await waitFor(() => {
            const containers = screen.getAllByTestId('container');
    
            const emailContainer = containers[0];
            const passwordContainer = containers[1];
    
            expect(emailContainer.props.style).toContainEqual(expect.objectContaining({ borderColor: 'red' }));
            expect(passwordContainer.props.style).toContainEqual(expect.objectContaining({ borderColor: 'red' }));
        });
    });
});

