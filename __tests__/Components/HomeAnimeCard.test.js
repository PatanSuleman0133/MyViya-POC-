import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import HomeAnimeCard from '../../src/Components/HomeAnimeCard';
import { LoginNotification } from '../../src/Assets/ImagesURLS';

const mockOnpress = jest.fn();
describe('HomeAnimeCard Component', () => {
    it('for snapshot',()=>{
        render(<HomeAnimeCard onPress={mockOnpress}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('renders correctly with all elements', () => {
        render(<HomeAnimeCard onPress={mockOnpress} />);
        expect(screen.getByText('Need a Login?')).toBeTruthy();
        expect(screen.getByText('Register HERE!')).toBeTruthy();
    });
    it('for image rendering',()=>{
        render(<HomeAnimeCard onPress={mockOnpress}/>);
        const cusImage=screen.getByTestId('image');
        expect(cusImage.props.source).toBe(LoginNotification);
    });
    it('handle onPress',()=>{
        render(<HomeAnimeCard onPress={mockOnpress}/>);
        fireEvent.press(screen.getByText('Register HERE!'));
        expect(mockOnpress).toHaveBeenCalled();
    });
});
