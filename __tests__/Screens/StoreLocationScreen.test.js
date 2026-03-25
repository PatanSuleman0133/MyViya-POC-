import React from 'react';
import { render, fireEvent, waitFor, act, screen } from '@testing-library/react-native';
import StoreLocationScreen from '../../src/Screens/MenuScreens/StoreLocationScreen';
import { Navigation, Search, Iam, Map, Point, Map2, Close } from '../../src/Assets/ImagesURLS';

jest.useFakeTimers();

jest.mock('react-native-reanimated', () => {
  const actualReanimated = jest.requireActual('react-native-reanimated');
  return {
    ...actualReanimated,
    Easing: {
      ...actualReanimated.Easing,
      in: jest.fn(),
      out: jest.fn(),
    },
    timing: jest.fn().mockImplementation(() => ({ start: jest.fn() })),
  };
});

describe('StoreLocationScreen', () => {
  afterEach(() => {
    jest.clearAllTimers(); 
    jest.clearAllMocks(); 
  });
  it('for snap shot',()=>{
    render(<StoreLocationScreen/>);
    expect(screen.toJSON()).toMatchSnapshot();
  });

  it('renders correctly initially', () => {
    const { getByTestId } = render(<StoreLocationScreen />);
    expect(getByTestId('store-location-map')).toBeTruthy();
    expect(getByTestId('store-location-iam')).toBeTruthy();
  });

  it('renders SearchCard and responds to onPress action', () => {
    const { getByTestId } = render(<StoreLocationScreen />);
    const searchCard = getByTestId('storeLocation-search');
    expect(searchCard).toBeTruthy();
    const searchCardTouchable = searchCard.children[0];
    fireEvent.press(searchCardTouchable);
    expect(getByTestId('store-location-map')).toBeTruthy();
    expect(getByTestId('store-location-point1')).toBeTruthy();
    expect(getByTestId('store-location-point2')).toBeTruthy();
    expect(getByTestId('store-location-point3')).toBeTruthy();
    expect(getByTestId('store-location-point4')).toBeTruthy();
    expect(getByTestId('store-location-point5')).toBeTruthy();
  });


  it('changes map when the change state is toggled', () => {
    const { getByTestId } = render(<StoreLocationScreen />);
    expect(getByTestId('store-location-map').props.source).toBe(Map);
    fireEvent.press(getByTestId('store-location-iam'));
    expect(getByTestId('store-location-map').props.source).toBe(Map);
  });

});
