import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import HelpSectionScreen from "../../src/Screens/HelpSectionScreens/HelpSectionScreen";
import { Provider } from "react-redux";
import store from "../../src/Saga/Store";


jest.mock('@react-navigation/native', () => ({
    useNavigation: jest.fn(() => ({
        navigate: jest.fn(),
    })),
}));
const mockNavigate = jest.fn();


describe('HelpSectionScreen screen', () => {
    const renderComponent = () =>
        render(
            <Provider store={store}>
                <HelpSectionScreen navigation={{ navigate: mockNavigate }} />
            </Provider>
        );
    beforeEach(() => {
        jest.clearAllMocks();
    });
    it('for snapshot',()=>{
        renderComponent();
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for render ',()=>{
        renderComponent();
        expect(screen.getByTestId('helpsection-screen')).toBeTruthy();
        expect(screen.getByText('Sign Up')).toBeTruthy();
        expect(screen.getByText("FAQ's")).toBeTruthy();
        expect(screen.getByText('Support Tutorials')).toBeTruthy();
        expect(screen.getByText('Store Location')).toBeTruthy();
        expect(screen.getByText('Knowledge center')).toBeTruthy();
        expect(screen.getByText('Phone Book')).toBeTruthy();
    });
    it('should navigate to FAQ screen',()=>{
        renderComponent();
        fireEvent.press(screen.getByText("FAQ's"));
        expect(mockNavigate).toHaveBeenCalledWith('FAQsScreen');
    });
    it('should navigate to Support screen',()=>{
        renderComponent();
        fireEvent.press(screen.getByText("Support Tutorials"));
        expect(mockNavigate).toHaveBeenCalledWith('SupportScreen');
    });
    it('should navigate to Phonbook screen',()=>{
        renderComponent();
        fireEvent.press(screen.getByText("Phone Book"));
        expect(mockNavigate).toHaveBeenCalledWith('PhoneBookScreen');
    });
});