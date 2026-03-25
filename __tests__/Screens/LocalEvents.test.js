import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import { createStore } from "redux";
import { Provider } from "react-redux";
import { useDispatch } from "react-redux";
import LocalEvents from "../../src/Screens/LocalEventsScreens/LocalEvents";
import { fetchLocalEventDataRequest } from "../../src/Saga/Actions";

jest.mock("../../src/Saga/Actions", () => ({
    fetchLocalEventDataRequest: jest.fn(),
}));

jest.mock('react-redux', () => ({
    ...jest.requireActual('react-redux'),
    useDispatch: jest.fn(),
}));
jest.mock("@react-navigation/native", () => ({
    useNavigation: () => ({
        navigate: mockNavigate,
    }),
}));

const mockNavigate = jest.fn();
const mockState = {
    LocalEventData: {
        localEventdata: {
            card: {
                title: "Music Fest 2024",
                date: "2024-12-31",
                location: "Event Center, Downtown",
            },
        },
        loading: false,
    },
};


const mockReducer = (state = mockState) => state;

describe("LocalEvents screen", () => {
    let mockDispatch;

    beforeEach(() => {
        mockDispatch = jest.fn();
        useDispatch.mockReturnValue(mockDispatch);
    });

    const renderComponent = () =>
        render(
            <Provider store={createStore(mockReducer)}>
                <LocalEvents navigation={{ navigate: mockNavigate }} />
            </Provider>
        );
    
    it('for snap shot',()=>{
        renderComponent();
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it("renders the screen correctly", () => {
        renderComponent();
        expect(screen.getByTestId("localevents-screen")).toBeTruthy();
        expect(screen.getByTestId('event-bigcard')).toBeTruthy();
    });
    it("dispatches fetchLocalEventDataRequest on mount", () => {
        renderComponent();
        expect(mockDispatch).toHaveBeenCalledWith(fetchLocalEventDataRequest());
    });
    it("navigates to LocalEventDetails screen on card press", () => {
        renderComponent();

        fireEvent.press(screen.getByTestId("event-bigcard"));
        expect(mockNavigate).toHaveBeenCalledWith("LocalEventDetails");
    });
    it('for render correct number of component',()=>{
        renderComponent();
        const card=screen.getAllByTestId('event-card');
        expect(card.length).toBe(10);
    });
    it("shows loading indicator when loading is true", () => {
        const loadingState = {
            ...mockState,
            LocalEventData: {
                ...mockState.LocalEventData,
                loading: true,
            },
        };
        const store = createStore(() => loadingState);

        render(
            <Provider store={store}>
                <LocalEvents navigation={{ navigate: mockNavigate }} />
            </Provider>
        );

        expect(screen.getByTestId("loading-indicator")).toBeTruthy();
    });
    
});
