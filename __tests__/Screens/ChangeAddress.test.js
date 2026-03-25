import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import ChangeAddress from '../../src/Screens/SideMenuScreens/ChangeAddress';
import { Provider } from 'react-redux';
import { createStore } from 'redux';


const mockNavigation = { goBack: jest.fn() };

const mockRoute = {
    params: {
        data: {
            contact: '12345',
            userId: '67890',
        },
    },
};


const mockReducer = (state = {}) => state;

const mockRouteNull = {
    params: null,
};

describe('ChangeAddress screen', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });
    it('for snapshot', () => {
        render(
            <Provider store={createStore(mockReducer)}>
                <ChangeAddress route={mockRoute} navigation={mockNavigation} />
            </Provider>
        );
        expect(screen.toJSON()).toMatchSnapshot();

    });

    it('should render without crashing', () => {
        render(
            <Provider store={createStore(mockReducer)}>
                <ChangeAddress route={mockRoute} navigation={mockNavigation} />
            </Provider>
        );
        expect(screen.getByText('Change Billing address')).toBeTruthy();
        expect(screen.getByText('Address Line 1')).toBeTruthy();
    });

    it('should display address details correctly', () => {
        render(
            <Provider store={createStore(mockReducer)}>
                <ChangeAddress route={mockRoute} navigation={mockNavigation} />
            </Provider>
        );
        expect(screen.getByText('#430 fort street')).toBeTruthy();
        expect(screen.getByText('new settlement')).toBeTruthy();
        expect(screen.getByText('George town')).toBeTruthy();
        expect(screen.getByText('Guayana')).toBeTruthy();
        expect(screen.getByText('565678')).toBeTruthy();
    });

    it('should show a popup when "Change Billing address" button is pressed', () => {
        render(
            <Provider store={createStore(mockReducer)}>
                <ChangeAddress route={mockRoute} navigation={mockNavigation} />
            </Provider>
        );
        fireEvent.press(screen.getByText('Change Billing address'));
        expect(screen.getByText('Billing address successfully changed!')).toBeTruthy();
    });

    it('should navigate back when popup "Okay" button is pressed', () => {
        render(
            <Provider store={createStore(mockReducer)}>
                <ChangeAddress route={mockRoute} navigation={mockNavigation} />
            </Provider>
        );
        fireEvent.press(screen.getByText('Change Billing address'));
        fireEvent.press(screen.getByText('Okay'));
        expect(mockNavigation.goBack).toHaveBeenCalledTimes(1);
    });

    it('handles missing data gracefully', () => {
        render(
            <Provider store={createStore(mockReducer)}>
                <ChangeAddress route={mockRouteNull} navigation={mockNavigation} />
            </Provider>
        );
    });
});
