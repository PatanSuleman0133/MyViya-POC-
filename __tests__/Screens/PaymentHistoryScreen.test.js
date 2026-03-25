import React from "react";
import { render, screen } from "@testing-library/react-native";
import PaymentHistoryScreen from "../../src/Screens/SideMenuScreens/PaymentHistoryScreen";
import { Provider } from "react-redux";
import { useDispatch } from "react-redux";
import { createStore } from "redux";
import { fetchPaymentDataRequest } from "../../src/Saga/Actions";

jest.mock("../../src/Saga/Actions", () => ({
    fetchPaymentDataRequest: jest.fn(),
}));

jest.mock("react-redux", () => ({
    ...jest.requireActual("react-redux"),
    useDispatch: jest.fn(),
}));
jest.mock("@react-navigation/native", () => ({
    useFocusEffect: jest.fn((callback) => callback()),
}));

const mockState = {
    PaymentData: {
        paymentdata: {
            statementNumber: "ST12345",
            number: "123456789",
            date: "2023-12-01",
            amount: "100.00",
            referenceNumber: "REF12345",
            type: "Credit",
            status: "Success",
        },
        loading: false,
    },
};

const mockReducer = (state = mockState) => state;

describe("PaymentHistoryScreen", () => {
    let mockDispatch;

    beforeEach(() => {
        mockDispatch = jest.fn();
        useDispatch.mockReturnValue(mockDispatch);
    });

    const renderComponent = () =>
        render(
            <Provider store={createStore(mockReducer)}>
                <PaymentHistoryScreen />
            </Provider>
        );

    it("for snapshot", () => {
        renderComponent();
        expect(screen.toJSON()).toMatchSnapshot();
    });

    it("for rendering", () => {
        renderComponent();
        expect(screen.getByTestId("payment-history-screen")).toBeTruthy();
        expect(screen.getByTestId("paymentscreen-bigcard")).toBeTruthy();
        expect(screen.getByTestId("paymentscreen-buttoncard")).toBeTruthy();
        expect(screen.getByTestId("paymentscreen-testcard")).toBeTruthy();
    });

    it("dispatches fetchPaymentDataRequest on mount", () => {
        renderComponent();
        expect(mockDispatch).toHaveBeenCalledWith(fetchPaymentDataRequest());
    });

    it("shows loading indicator when loading is true", () => {
        const loadingState = {
            ...mockState,
            PaymentData: {
                ...mockState.PaymentData,
                loading: true,
            },
        };
        const store = createStore(() => loadingState);

        render(
            <Provider store={store}>
                <PaymentHistoryScreen />
            </Provider>
        );

        expect(screen.getByTestId("loading-indicator")).toBeTruthy();
    });
});
