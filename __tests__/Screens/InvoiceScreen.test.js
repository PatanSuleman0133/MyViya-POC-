import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react-native';
import InvoiceScreen from '../../src/Screens/SideMenuScreens/InvoiceScreen';

describe('InvoiceScreen', () => {
  const mockData = {
    invoiceNumber: '123456',
    invoiceDate: '2023-12-25',
    dueDate: '2024-01-01',
    totalAmount: '$999.99',
    accountType1: 'Savings',
    accountType2: 'Current',
    accountType3: 'Credit',
    amount1: '$300.00',
    amount2: '$400.00',
    amount3: '$299.99',
  };

  const mockRoute = {
    params: { data: mockData },
  };

  const mockRouteNull = {
    params: null,
  };
  it('for snapshot',()=>{
    render(<InvoiceScreen route={mockRoute}/>);
    expect(screen.toJSON()).toMatchSnapshot();
  });

  it('renders correctly with valid data', () => {
    const { getByText, getByTestId } = render(<InvoiceScreen route={mockRoute} />);

    expect(getByText('123456')).toBeTruthy(); 
    expect(getByText('2023-12-25')).toBeTruthy();
    expect(getByText('2024-01-01')).toBeTruthy(); 
    expect(getByText('$999.99')).toBeTruthy(); 
    expect(getByText('Savings')).toBeTruthy(); 
    expect(getByText('Current')).toBeTruthy(); 
    expect(getByText('Credit')).toBeTruthy(); 
    expect(getByText('$300.00')).toBeTruthy(); 
    expect(getByText('$400.00')).toBeTruthy(); 
    expect(getByText('$299.99')).toBeTruthy(); 
  });

  it('handles missing data gracefully', () => {
    const { queryByText } = render(<InvoiceScreen route={mockRouteNull} />);

    expect(queryByText('123456')).toBeNull(); 
    expect(queryByText('2023-12-25')).toBeNull(); 
    expect(queryByText('2024-01-01')).toBeNull(); 
    expect(queryByText('$999.99')).toBeNull(); 
    expect(queryByText('Savings')).toBeNull(); 
    expect(queryByText('Current')).toBeNull(); 
    expect(queryByText('Credit')).toBeNull(); 
    expect(queryByText('$300.00')).toBeNull(); 
    expect(queryByText('$400.00')).toBeNull(); 
    expect(queryByText('$299.99')).toBeNull(); 
  });

  it('handles button press event', () => {
    const { getByText } = render(<InvoiceScreen route={mockRoute} />);

    const button = getByText('Download Invoice');
    fireEvent.press(button);
    expect(button).toBeTruthy(); 
  });
});
