import React from 'react';
import { render, screen } from '@testing-library/react-native';
import DetailsScreen from '../../src/Screens/SideMenuScreens/Details';
import { PromoDetails } from '../../src/Assets/ImagesURLS';

describe('Details Screen', () => {
  const mockData = {
    title: 'Sample Title',
    body1: 'Sample Body 1',
    body2: 'Sample Body 2',
    total: '$99',
  };

  const mockRoute = {
    params: {
      data: mockData,
    },
  };

  const mockRouteNull = {
    params: null,
  };
  it('for snapshot',()=>{
    render(<DetailsScreen route={mockRoute}/>);
    expect(screen.toJSON()).toMatchSnapshot();
  });

  it('renders the Details screen correctly', () => {
    const { getByTestId } = render(<DetailsScreen route={mockRoute} />);
    expect(getByTestId('image')).toBeTruthy();
  });

  it('passes the correct data to the card component', () => {
    const { getByText } = render(<DetailsScreen route={mockRoute} />);
    expect(getByText('Sample Title')).toBeTruthy();
    expect(getByText('Sample Body 1')).toBeTruthy();
    expect(getByText('Sample Body 2')).toBeTruthy();
    expect(getByText('$99')).toBeTruthy();
  });

  it('passes the correct image to the card component', () => {
    const { getByTestId } = render(<DetailsScreen route={mockRoute} />);
    const image = getByTestId('image');
    expect(image.props.source).toEqual(PromoDetails);
  });
  it('handles missing data gracefully', () => {
    const { queryByText } = render(<DetailsScreen route={mockRouteNull} />);
    expect(queryByText('Sample Title')).toBeNull();
    expect(queryByText('Sample Body 1')).toBeNull();
  });

  


});
