import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import Register from "../../src/Screens/RegisterScreens/Register";

const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => ({
    useNavigation: () => ({
        navigate: mockNavigate,
    }),
}));

describe('Register screen', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });
    it('for snapshot', () => {
        render(<Register navigation={{ navigate: mockNavigate }} />);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('renders all input fields and the button', () => {
        render(<Register navigation={{ navigate: mockNavigate }} />);

        expect(screen.getByText('Customer number')).toBeTruthy();
        expect(screen.getByText('Statement code')).toBeTruthy();
        expect(screen.getByText('User ID')).toBeTruthy();
        expect(screen.getByText('First name')).toBeTruthy();
        expect(screen.getByText('Last name')).toBeTruthy();
        expect(screen.getByText('Primary email')).toBeTruthy();
        expect(screen.getByText('Secondary email')).toBeTruthy();
        expect(screen.getByText('Phone number')).toBeTruthy();
        expect(screen.getByText('Next')).toBeTruthy();
    });
    it('renders the correct number of text inputs', () => {
        render(<Register navigation={{ navigate: mockNavigate }} />);
        const textInputs = screen.getAllByTestId('register-text');
        expect(textInputs.length).toBe(8);
    });
    it('navigates to the next screen with valid inputs', () => {
        render(<Register navigation={{ navigate: mockNavigate }} />);

        fireEvent.changeText(screen.getByText('Customer number'), '12345');
        fireEvent.changeText(screen.getByText('Statement code'), '67890');
        fireEvent.changeText(screen.getByText('User ID'), 'validUser');
        fireEvent.changeText(screen.getByText('Primary email'), 'test@example.com');
        fireEvent.changeText(screen.getByText('First name'), 'John');
        fireEvent.changeText(screen.getByText('Last name'), 'Doe');
        fireEvent.changeText(screen.getByText('Secondary email'), 'secondary@example.com');
        fireEvent.changeText(screen.getByText('Phone number'), '5555555555');

        fireEvent.press(screen.getByText('Next'));

        expect(mockNavigate).toHaveBeenCalledWith('Register2', {
            user: 'validUser',
            customerNumber: '12345',
            statementCode: '67890',
            firstName: 'John',
            lastName: 'Doe',
            email: 'test@example.com',
            secondaryEmail: 'secondary@example.com',
            contact: '5555555555',
        });
    });
    it('for image rendering', () => {
        render(<Register navigation={{ navigate: mockNavigate }} />);
        const textInputs = screen.getAllByTestId('track-image');
        expect(textInputs.length).toBe(1);
    });
    it('for button rendering', () => {
        render(<Register navigation={{ navigate: mockNavigate }} />);
        const textInputs = screen.getAllByTestId('register-button');
        expect(textInputs.length).toBe(1);
    });
    it('for onpress event', () => {
        render(<Register navigation={{ navigate: mockNavigate }} />);

        const nextButton = screen.getByTestId('register-button');
        fireEvent.press(nextButton);
        expect(mockNavigate).not.toHaveBeenCalled();
    });

});