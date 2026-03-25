import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import FAQsScreen from "../../src/Screens/HelpSectionScreens/FAQsScreen";
import { Provider } from "react-redux";
import store from "../../src/Saga/Store";

describe('FAQsScreen screen', () => {
    const renderComponent = () =>
        render(
            <Provider store={store}>
                <FAQsScreen/>
            </Provider>
        );
    it('for snapshot',()=>{
        renderComponent();
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        renderComponent();
        expect(screen.getByTestId('faqs-screen')).toBeTruthy();
        expect(screen.getByText("TV FAQ's")).toBeTruthy();
        expect(screen.getByText('Mobile FAQs')).toBeTruthy();
        expect(screen.getByText("Internet FAQ's")).toBeTruthy();
        expect(screen.getByText("Billing FAQ's")).toBeTruthy();
        expect(screen.getByText("1 Gig FAQ's")).toBeTruthy();
    });
});