import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import MyPlanScreen from "../../src/Screens/MenuScreens/MyPlanScreen";
import { Provider } from "react-redux";
import { useDispatch } from "react-redux";
import { createStore } from "redux";
import { fetchPlanDataRequest } from "../../src/Saga/Actions";

jest.mock("../../src/Saga/Actions", () => ({
    fetchPlanDataRequest: jest.fn(),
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
    PlanData: {
        plandata: {
            customerNumber: '123',
            accountNumber: 'number',
            service: 'demo',
            planRate: 'free',
            planDiscrip: "sample",
            total: 'total',
            serviceAccounts: 'demo1',
        },
        loading: false,
    },
};


const mockReducer = (state = mockState) => state;

describe('MyPlanScreen screen', () => {
    let mockDispatch;

    beforeEach(() => {
        mockDispatch = jest.fn();
        useDispatch.mockReturnValue(mockDispatch);
    });

    const renderComponent = () =>
        render(
            <Provider store={createStore(mockReducer)}>
                <MyPlanScreen navigation={{ navigate: mockNavigate }} />
            </Provider>
        );
    it('for snap shot', () => {
        renderComponent();
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering', () => {
        renderComponent();
        expect(screen.getByTestId('myplan-screen')).toBeTruthy();
        expect(screen.getByTestId('logged-card')).toBeTruthy();
        expect(screen.getByTestId('myplan-screencard')).toBeTruthy();
    });
    it("dispatches fetchLocalEventDataRequest on mount", () => {
        renderComponent();
        expect(mockDispatch).toHaveBeenCalledWith(fetchPlanDataRequest());
    });
    it("shows loading indicator when loading is true", () => {
        const loadingState = {
            ...mockState,
            PlanData: {
                ...mockState.PlanData,
                loading: true,
            },
        };
        const store = createStore(() => loadingState);

        render(
            <Provider store={store}>
                <MyPlanScreen navigation={{ navigate: mockNavigate }} />
            </Provider>
        );

        expect(screen.getByTestId("loading-indicator")).toBeTruthy();
    });
    it('should navigate to other screen', () => {
        renderComponent();
        fireEvent.press(screen.getByTestId('myplan-screencard'));
        expect(mockNavigate).toHaveBeenCalledWith('MyPlan2', {
            details: {
                accountNumber: 'number',
                customerNumber: '123',
                planDiscrip: 'sample',
                planRate: 'free',
                service: 'demo',
                serviceAccounts: 'demo1',
                total: 'total',
            },
        });
    });

});
