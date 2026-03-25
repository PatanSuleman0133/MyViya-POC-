import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import { createStore } from "redux";
import { Provider } from "react-redux";
import { useSelector } from "react-redux";
import MyInfoScreen from "../../src/Screens/SideMenuScreens/MyInfoScreen";

const mockUserData = {
    userId: "12345",
    contact: "12345",
    fName: "John",
    lName: "Doe",
    customerNumber: "987654321",
    primaryEmail: "john.doe@example.com",
};

jest.mock('react-redux', () => ({
    ...jest.requireActual('react-redux'),
    useSelector: jest.fn(),
}));

jest.mock('@react-navigation/native', () => ({
    useNavigation: () => ({
        navigate: jest.fn(),
    }),
}));

const mockNavigate = jest.fn();

const mockState = {
    UserData: {
        user: mockUserData, 
    },
};

const mockReducer = (state = mockState) => state;

describe("MyInfoScreen", () => {
    beforeEach(() => {
        useSelector.mockReturnValue(mockState.UserData); 
    });

    const renderComponent = () =>
        render(
            <Provider store={createStore(mockReducer)}>
                <MyInfoScreen navigation={{ navigate: mockNavigate }} />
            </Provider>
        );

    it('for snapshot',()=>{
        renderComponent();
        expect(screen.toJSON()).toMatchSnapshot();
    });

    it('renders the screen correctly', () => {
        renderComponent();
        expect(screen.getByTestId("myinfo-screen")).toBeTruthy();
        expect(screen.getByTestId('myinfo-datacard')).toBeTruthy();
        expect(screen.getByTestId('myinfoscreen-navcard')).toBeTruthy();
    });

    it('displays user information correctly', () => {
        renderComponent();
        expect(screen.getByText('12345')).toBeTruthy();
        expect(screen.getByText('+91 12345')).toBeTruthy();
        expect(screen.getByText('John')).toBeTruthy();
        expect(screen.getByText('Doe')).toBeTruthy();
        expect(screen.getAllByText('987654321')).toBeTruthy();
        expect(screen.getByText('First name')).toBeTruthy();
        expect(screen.getByText('Last name')).toBeTruthy();
        expect(screen.getByText('Customer Number')).toBeTruthy();
        expect(screen.getByText('Sequence Number')).toBeTruthy();

        expect(screen.getByText('Email ID')).toBeTruthy();
        expect(screen.getByText('john.doe@example.com')).toBeTruthy();
        expect(screen.getByText('Billing Address')).toBeTruthy();
        expect(screen.getByText('Change Password')).toBeTruthy();
        expect(screen.getByText('Security Settings')).toBeTruthy();
        expect(screen.getByText('#430 fort street,new settlement, george town, Guayana')).toBeTruthy();
    });
    it('should navigate email screen', () => {
        renderComponent();
        fireEvent.press(screen.getByText('john.doe@example.com'));
        expect(mockNavigate).toHaveBeenCalledWith('ChangeEmail', { data: mockUserData });
    });
    it('should navigate address screen', () => {
        renderComponent();
        fireEvent.press(screen.getByText('#430 fort street,new settlement, george town, Guayana'));
        expect(mockNavigate).toHaveBeenCalledWith('ChangeAddress', { data: mockUserData });
    });
    it('should navigate password screen', () => {
        renderComponent();
        fireEvent.press(screen.getByText('Change Password'));
        expect(mockNavigate).toHaveBeenCalledWith('ChangePassword', { data: mockUserData });
    });
    it('should navigate security screen', () => {
        renderComponent();
        fireEvent.press(screen.getByText('Security Settings'));
        expect(mockNavigate).toHaveBeenCalledWith('SecuritySettings');
    });

});
