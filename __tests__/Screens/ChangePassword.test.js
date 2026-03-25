import { render, fireEvent, screen } from '@testing-library/react-native';
import ChangePassword from '../../src/Screens/SideMenuScreens/ChangePassword';

describe('ChangePassword Component', () => {

  const mockNavigate = jest.fn();
  const mockRoute = {
    params: {
      data: {
        userId: 'user123',
        password: 'password123'
      }
    }
  };

  const mockRouteNull = {
    params: null,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });
  it('for snapshot', () => {
    render(<ChangePassword route={mockRoute} navigation={{ navigate: mockNavigate }} />);
    expect(screen.toJSON()).toMatchSnapshot();
  });

  it('should render correctly', () => {
    render(<ChangePassword route={mockRoute} navigation={{ navigate: mockNavigate }} />);


    expect(screen.getByDisplayValue('user123')).toBeTruthy();
    expect(screen.getByDisplayValue('password123')).toBeTruthy();
    expect(screen.getByPlaceholderText('Enter New Password')).toBeTruthy();
    expect(screen.getByPlaceholderText('Confirm New Password')).toBeTruthy();


    expect(screen.getByText('Password must contain at least 6 characters, including UPPER/lower cases and Numbers')).toBeTruthy();
  });

  it('should display popup when Change password button is pressed', () => {
    render(<ChangePassword route={mockRoute} navigation={{ navigate: mockNavigate }} />);


    fireEvent.press(screen.getByText('Change password'));


    expect(screen.getByText('Your Password successfully changed!')).toBeTruthy();
  });

  it('should navigate to Login2 screen when popup button is pressed', () => {
    render(<ChangePassword route={mockRoute} navigation={{ navigate: mockNavigate }} />);


    fireEvent.press(screen.getByText('Change password'));

    fireEvent.press(screen.getByText('Your Password successfully changed!'));

    expect(mockNavigate).toHaveBeenCalledWith('Login2');
  });

  it('should show password validation message', () => {
    render(<ChangePassword route={mockRoute} navigation={{ navigate: mockNavigate }} />);

    expect(screen.getByText('Password must contain at least 6 characters, including UPPER/lower cases and Numbers')).toBeTruthy();
  });

  it('handles missing data gracefully', () => {
    render(<ChangePassword route={mockRouteNull} navigation={{ navigate: mockNavigate }} />);
  });

});
