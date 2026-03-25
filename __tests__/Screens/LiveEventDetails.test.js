import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import LiveEventDetails from "../../src/Screens/LiveEventsScreens/LiveEventDetails";
import { Provider } from "react-redux";
import { createStore } from "redux";
import { useDispatch } from "react-redux";
import { fetchLiveEventDataRequest } from "../../src/Saga/Actions";

jest.mock("../../src/Saga/Actions", () => ({
    fetchLiveEventDataRequest: jest.fn(),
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
    LiveEventData: {
        liveEventdata: {
            title: "title",
            body: 'body',
            date: {
                day: 'day',
                time: "time",
            },
            address: {
                place: "place",
                area: 'area',
            },
        },
        loading: false,
    },
};


const mockReducer = (state = mockState) => state;

describe('LiveEventDetails screen', () => {
    let mockDispatch;

    beforeEach(() => {
        mockDispatch = jest.fn();
        useDispatch.mockReturnValue(mockDispatch);
    });
    const renderComponent = () =>
        render(
            <Provider store={createStore(mockReducer)}>
                <LiveEventDetails />
            </Provider>
        );
    it('for snap shot', () => {
        renderComponent();
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering', () => {
        renderComponent();
        expect(screen.getByTestId('live-event-details')).toBeTruthy();
        expect(screen.getByTestId('event-details-card')).toBeTruthy();
    });
    it("dispatches fetchLocalEventDataRequest on mount", () => {
        renderComponent();
        expect(mockDispatch).toHaveBeenCalledWith(fetchLiveEventDataRequest());
    });
    it("shows loading indicator when loading is true", () => {
        const loadingState = {
            ...mockState,
            LiveEventData: {
                ...mockState.LiveEventData,
                loading: true,
            },
        };
        const store = createStore(() => loadingState);

        render(
            <Provider store={store}>
                <LiveEventDetails />
            </Provider>
        );

        expect(screen.getByTestId("loading-indicator")).toBeTruthy();
    });
});