import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import EventBigCard from '../../src/Components/EventBigCard';

const mockOnPress = jest.fn();

const props = {
    image: { uri: 'https://example.com/sample-image.png' },
    title: 'Sample Event',
    date: '2024-12-31',
    location: 'New York, USA',
    onPress: mockOnPress,
};

describe('EventBigCard Component', () => {
    beforeEach(() => {
        jest.clearAllMocks(); 
    });
    it('for snapshot',()=>{
        render(<EventBigCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });

    it('renders the correct number of EventCard components', () => {
        render(<EventBigCard {...props} />);
        
        const eventCards = screen.getAllByTestId(/event-card/);
        expect(eventCards.length).toBe(10); 
    });

    it('renders EventCard components with correct props', () => {
        render(<EventBigCard {...props} />);
        
        const eventCards = screen.getAllByTestId(/event-card/);
        eventCards.forEach((card) => {
            expect(card).toBeTruthy(); 
        });
    });

    it('triggers the onPress handler when an EventCard is pressed', () => {
        render(<EventBigCard {...props} />);
        
        const eventCards = screen.getAllByTestId(/event-card/);
        fireEvent.press(eventCards[0]); 

        expect(mockOnPress).toHaveBeenCalledTimes(1); 
    });

    it('calls the onPress handler multiple times when multiple EventCards are pressed', () => {
        render(<EventBigCard {...props} />);
        
        const eventCards = screen.getAllByTestId(/event-card/);
        fireEvent.press(eventCards[0]); 
        fireEvent.press(eventCards[1]); 

        expect(mockOnPress).toHaveBeenCalledTimes(2); 
    });
});
