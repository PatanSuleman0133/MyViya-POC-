import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import LocalEventDetails from "../../src/Screens/LocalEventsScreens/LocalEventDetails";
import { createStore } from "redux";
import { Provider } from "react-redux";
import { useDispatch } from "react-redux";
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
            title: "title",
            body: 'body',
            date: {
                day: 'day',
                time: 'time',
            },
            address: {
                area: 'area',
                place: 'place',
            },
        },
        loading: false,
    },
};
const mockReducer = (state = mockState) => state;

describe('LocalEventDetails screen', () => {
    let mockDispatch;

    beforeEach(() => {
        mockDispatch = jest.fn();
        useDispatch.mockReturnValue(mockDispatch);
    });

    const renderComponent = () =>
        render(
            <Provider store={createStore(mockReducer)}>
                <LocalEventDetails />
            </Provider>
        );
    it('for snap shot', () => {
        renderComponent();
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering', () => {
        renderComponent();
        expect(screen.getByTestId('Local-event-details')).toBeTruthy();
        expect(screen.getByTestId('event-details-card')).toBeTruthy();
    });
    it("dispatches fetchLocalEventDataRequest on mount", () => {
        renderComponent();
        expect(mockDispatch).toHaveBeenCalledWith(fetchLocalEventDataRequest());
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
                <LocalEventDetails />
            </Provider>
        );

        expect(screen.getByTestId("loading-indicator")).toBeTruthy();
    });
});