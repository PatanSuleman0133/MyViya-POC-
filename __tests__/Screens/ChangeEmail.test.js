import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import ChangeEmail from '../../src/Screens/SideMenuScreens/ChangeEmail';
import { Provider } from 'react-redux';
import { createStore } from 'redux';

// Mock navigation and route params
const mockNavigation = { goBack: jest.fn() };

const mockRoute = {
    params: {
        data: {
            contact: '12345',
            userId: '67890',
            primaryEmail: 'primary@example.com',
            secondaryEmail: 'secondary@example.com',
        },
    },
};

// Mock Redux store
const mockReducer = (state = {}) => state;

const mockRouteNull = {
    params: null,
  };

describe('ChangeEmail screen', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });
    const renderComponent = () =>
        render(
            <Provider store={createStore(mockReducer)}>
                <ChangeEmail route={mockRoute} navigation={mockNavigation} />
            </Provider>
        );

    it('for snapshot',()=>{
        renderComponent();
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('should render without crashing', () => {
        renderComponent();
        expect(screen.getByTestId('change-email')).toBeTruthy();
        expect(screen.getByTestId('change-screen-card')).toBeTruthy();
        expect(screen.getByText('+91 12345')).toBeTruthy();
        expect(screen.getByText('67890')).toBeTruthy();
        expect(screen.getByTestId('change-selector')).toBeTruthy();
        expect(screen.getByText('Select')).toBeTruthy();
        expect(screen.getByText('Select email you wish to change')).toBeTruthy();
        expect(screen.getByText('Change Email ID')).toBeTruthy();
        expect(screen.getByTestId('register-button')).toBeTruthy();
    });
    it('handle onPress events',()=>{
        renderComponent();
        fireEvent.press(screen.getByTestId('change-selector'));
        expect(screen.getByText('Primary email ID')).toBeTruthy();
        expect(screen.getByText('Secondary email ID')).toBeTruthy();
    });
    it('handle onPress events for primary email',()=>{
        const { queryByTestId }=renderComponent();
        fireEvent.press(screen.getByTestId('change-selector'));
        expect(screen.getByText('Primary email ID')).toBeTruthy();
        expect(screen.getByText('Secondary email ID')).toBeTruthy();
        fireEvent.press(screen.getByText('Primary email ID'));
        expect(queryByTestId('change-selector')).toBeNull();
        expect(screen.getByTestId('primary-email')).toBeTruthy();
        expect(screen.getByText('Current Primary Email')).toBeTruthy();
        expect(screen.getByText('New Primary Email')).toBeTruthy();
        expect(screen.getByText('primary@example.com')).toBeTruthy();
        expect(screen.getByText('Enter new email')).toBeTruthy();
    });
    it('handle onPress events for Secondry email',()=>{
        const { queryByTestId }=renderComponent();
        fireEvent.press(screen.getByTestId('change-selector'));
        expect(screen.getByText('Primary email ID')).toBeTruthy();
        expect(screen.getByText('Secondary email ID')).toBeTruthy();
        fireEvent.press(screen.getByText('Secondary email ID'));
        expect(queryByTestId('change-selector')).toBeNull();
        expect(screen.getByTestId('secondary-email')).toBeTruthy();
        expect(screen.getByText('Current Secondary Email')).toBeTruthy();
        expect(screen.getByText('New Secondary Email')).toBeTruthy();
        expect(screen.getByText('secondary@example.com')).toBeTruthy();
        expect(screen.getByText('Enter new email')).toBeTruthy();
    });

    it('should show pop up and navigate back',()=>{
        const { queryByTestId }=renderComponent();
        fireEvent.press(screen.getByTestId('change-selector'));
        expect(screen.getByText('Primary email ID')).toBeTruthy();
        expect(screen.getByText('Secondary email ID')).toBeTruthy();
        fireEvent.press(screen.getByText('Secondary email ID'));
        expect(queryByTestId('change-selector')).toBeNull();
        expect(screen.getByTestId('secondary-email')).toBeTruthy();
        expect(screen.getByText('Current Secondary Email')).toBeTruthy();
        expect(screen.getByText('New Secondary Email')).toBeTruthy();
        expect(screen.getByText('secondary@example.com')).toBeTruthy();
        expect(screen.getByText('Enter new email')).toBeTruthy();

        fireEvent.press(screen.getByText('Change Email ID'));
        expect(screen.getByTestId('pop-up')).toBeTruthy();
        expect(screen.getByText('Email ID successfully changed!')).toBeTruthy();
        fireEvent.press(screen.getByText('Okay'));
        expect(mockNavigation.goBack).toHaveBeenCalledTimes(1);
        
    });

    it('handles missing data gracefully', () => {
        render(
            <Provider store={createStore(mockReducer)}>
                <ChangeEmail route={mockRouteNull} navigation={mockNavigation} />
            </Provider>
        );
    });
   
});
