import React from 'react';
import { render, fireEvent, screen, waitFor } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import store from '../../src/Saga/Store';
import Login from '../../src/Screens/LoginScreens/Login';
import { CheckBox,Prepaid,PayByPhone ,LoginAlert} from '../../src/Assets/ImagesURLS';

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

describe('Login Screen', () => {
    const renderComponent = () =>
        render(
            <Login navigation={{ navigate: mockNavigate }} />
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
        expect(screen.getByText('Need a Login?')).toBeTruthy();
    });

    it('should navigate to ForgotPassword screen on click', () => {
        renderComponent();

        fireEvent.press(screen.getByText('Forgot password?'));

        expect(mockNavigate).toHaveBeenCalledWith('ForgotPassword');
    });

    it('should navigate to Register1 screen on click Register HERE!', () => {
        renderComponent();

        fireEvent.press(screen.getByText('Register HERE!'));

        expect(mockNavigate).toHaveBeenCalledWith('Register1');
    });

    it('should show banner after successful password validation', async () => {
        renderComponent();

        fireEvent.changeText(screen.getByPlaceholderText('Email or User ID'), 'valid@example.com');
        fireEvent.changeText(screen.getByPlaceholderText('Password'), 'validpassword');       
        fireEvent.press(screen.getByText('Sign In'));

        await waitFor(() => expect(screen.getByText('Need a Login?')).toBeTruthy());
    });
    it('renders the correct number of components', () => {
        renderComponent();
        const textInputs = screen.getAllByTestId('container');
        const closeBtn=screen.getAllByTestId('cus-button');
        const submitBtn=screen.getAllByText('Sign In');

        expect(textInputs.length).toBe(2);
        expect(closeBtn.length).toBe(1);
        expect(submitBtn.length).toBe(1);
    });

    it('for images rendering',()=>{
        renderComponent();
        expect(screen.getByTestId('login-checkbox').props.source).toBe(CheckBox);
        expect(screen.getByTestId('login-prepaid').props.source).toBe(Prepaid);
        expect(screen.getByTestId('login-paybyphone').props.source).toBe(PayByPhone);
        expect(screen.getByTestId('login-alert').props.source).toBe(LoginAlert);
    }); 
    it('should handle login with invalid email', async () => {
        renderComponent();

        fireEvent.changeText(screen.getByPlaceholderText('Email or User ID'), 'invalid-email');
        fireEvent.changeText(screen.getByPlaceholderText('Password'), 'validpassword');
        fireEvent.press(screen.getByText('Sign In'));

        await waitFor(() => expect(screen.getByText('Please enter a valid email')).toBeTruthy());
    });
    

});
