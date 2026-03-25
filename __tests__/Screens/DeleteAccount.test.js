import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import DeleteAccount from "../../src/Screens/SideMenuScreens/DeleteAccount";
import { Provider } from "react-redux";
import store from "../../src/Saga/Store";

jest.mock('@react-navigation/native', () => ({
    useNavigation: () => ({
        navigate: mockNavigate,
    }),
}));
const mockNavigate = jest.fn();

describe('DeleteAccount screen',()=>{
    beforeEach(() => {
        jest.clearAllMocks();
    });
    const renderComponent=()=>
        render(
            <Provider store={store}>
                <DeleteAccount navigation={{navigate:mockNavigate}}/>
            </Provider>
        );
    it('for snapshot',()=>{
        renderComponent();
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        renderComponent();
        expect(screen.getByTestId('delete-account')).toBeTruthy();
        expect(screen.getByTestId('delete-screen-card')).toBeTruthy();
        expect(screen.getByText("We're sorry to hear that you want to delete your account")).toBeTruthy();
        expect(screen.getByText('Are you sure you want to proceed with deleting your MyViya account?')).toBeTruthy();
        expect(screen.getByText("Please note that onces deleted,your account can't be restored")).toBeTruthy();
        expect(screen.getByText('If you wish to use our service again,you will need to create a new account.')).toBeTruthy();
        expect(screen.getByText('Delete')).toBeTruthy();
    });
    it('to show popup and navigate to other screen',()=>{
        renderComponent();
        fireEvent.press(screen.getByText('Delete'));
        expect(screen.getByTestId('register-success')).toBeTruthy();
        expect(screen.getByText('Your Account successfully deleted!')).toBeTruthy();

        //navigation
        fireEvent.press(screen.getByText('Okay'));
        expect(mockNavigate).toHaveBeenCalledWith('Main');
    });
});
