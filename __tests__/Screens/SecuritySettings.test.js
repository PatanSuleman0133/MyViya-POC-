import React from 'react';
import { render, screen } from '@testing-library/react-native';
import SecuritySettings from '../../src/Screens/SideMenuScreens/SecuritySettings';

describe('SecuritySettings', () => {
  it('for snapshot',()=>{
    render(<SecuritySettings/>);
    expect(screen.toJSON()).toMatchSnapshot();
  });
  it('renders Face unlock & Biometrics card correctly', () => {
    render(<SecuritySettings/>);
    expect(screen.getByTestId('security-screen')).toBeTruthy();
    const cards=screen.getAllByTestId('securityscreen-card');
    expect(cards.length).toBe(2);
    expect(screen.getByText('Face unlock & Biometircs')).toBeTruthy();
    expect(screen.getByText(/Push Notifications/)).toBeTruthy();
    expect(screen.getByText(/Enable or disable finger pirnt, face ID/)).toBeTruthy();
    expect(screen.getByText('Enable or disable push notifications')).toBeTruthy();
  });
});
