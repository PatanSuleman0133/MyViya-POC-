import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import PaymentScreen from "../../src/Screens/MenuScreens/PaymentScreen";
import { Provider } from "react-redux";
import store from "../../src/Saga/Store";
import { Alert } from "react-native";

jest.spyOn(Alert, "alert").mockImplementation(() => { });

const route = {
    params: {
        partPay: "52",
    },
};
const mockRouteNull = {
    params: null,
};
describe("PaymentScreen", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    const renderComponent = () =>
        render(
            <Provider store={store}>
                <PaymentScreen route={route} />
            </Provider>
        );
    it('for test cases', () => {
        renderComponent();
        expect(screen.toJSON()).toMatchSnapshot();
    });

    it("renders correctly", () => {
        renderComponent();
        expect(screen.getByTestId("payment-screen")).toBeTruthy();
        expect(screen.getByText("Choose payment options")).toBeTruthy();
        expect(screen.getByText("Pay Total")).toBeTruthy();
        expect(screen.getByText("52")).toBeTruthy();
        expect(screen.getByTestId("paybill-paymentcard")).toBeTruthy();
        expect(screen.getByText("Pay now")).toBeTruthy();
    });

    it("handles onPress event correctly", () => {
        renderComponent();

        fireEvent.press(screen.getByTestId("paybill-button"));

        fireEvent.press(screen.getByText("Pay now"));
        expect(Alert.alert).toHaveBeenCalledWith("Paid Successfully");

    });
    it("handles onPress event correctly", () => {
        renderComponent();
        fireEvent.press(screen.getByText("Pay now"));
        expect(Alert.alert).toHaveBeenCalledWith("Please select a payment option");
    });

    it('handles missing data gracefully', () => {
        render(
            <Provider store={store}>
                <PaymentScreen route={mockRouteNull} />
            </Provider>
        );
    });

});
