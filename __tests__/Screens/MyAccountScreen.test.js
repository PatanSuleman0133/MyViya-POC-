import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import MyAccountScreen from "../../src/Screens/MenuScreens/MyAccountScreen";
import { Provider } from "react-redux";
import { useDispatch } from "react-redux";
import { createStore } from "redux";
import { fetchMyAccountDataRequest } from "../../src/Saga/Actions";

jest.mock("../../src/Saga/Actions", () => ({
    fetchMyAccountDataRequest: jest.fn(),
}));

jest.mock('react-redux', () => ({
    ...jest.requireActual('react-redux'),
    useDispatch: jest.fn(),
}));
jest.mock("@react-navigation/native", () => ({
    useFocusEffect: jest.fn((callback) => callback()),
    useNavigation: () => ({
        navigate: mockNavigate,
    }),
}));

const mockNavigate = jest.fn();
const mockState = {
    MyAccountData: {
        myaccountdata: {
            customerNumber: '123',
            accountType1: 'type1',
            accountType3: 'type2',
            accountType3: 'type3',
            accountNumber: 'number',
        },
        loading: false,
    },
};


const mockReducer = (state = mockState) => state;

describe('MyAccountScreen screen',()=>{
    let mockDispatch;

    beforeEach(() => {
        mockDispatch = jest.fn();
        useDispatch.mockReturnValue(mockDispatch);
    });

    const renderComponent = () =>
        render(
            <Provider store={createStore(mockReducer)}>
                <MyAccountScreen navigation={{navigate:mockNavigate}} />
            </Provider>
        );
    it('for snap shot',()=>{
        renderComponent();
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        renderComponent();
        expect(screen.getByTestId('myaccount-screen')).toBeTruthy();
        expect(screen.getByText('Accounts on selected statement')).toBeTruthy();
        expect(screen.getByText('VIEW')).toBeTruthy();
        expect(screen.getByTestId('logged-card')).toBeTruthy();
        const cards=screen.getAllByTestId('myaccount-screencard');
        expect(cards.length).toBe(3);
        const dropCard=screen.getAllByTestId('myaccountscreen-drop');
        expect(dropCard.length).toBe(1);
    });
    it("shows loading indicator when loading is true", () => {
        const loadingState = {
            ...mockState,
            MyAccountData: {
                ...mockState.MyAccountData,
                loading: true,
            },
        };
        const store = createStore(() => loadingState);

        render(
            <Provider store={store}>
                <MyAccountScreen navigation={{navigate:mockNavigate}} />
            </Provider>
        );

        expect(screen.getByTestId("loading-indicator")).toBeTruthy();
    });
    it('should navigate to home screen',()=>{
        renderComponent();
        fireEvent.press(screen.getByText('VIEW'));
        expect(mockNavigate).toHaveBeenCalledWith('Home');
    });
    it("dispatches fetchLocalEventDataRequest on mount", () => {
        renderComponent();
        expect(mockDispatch).toHaveBeenCalledWith(fetchMyAccountDataRequest());
    });
});
