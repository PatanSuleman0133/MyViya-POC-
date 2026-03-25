import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import EventCard from "../../src/Components/EventCard";

const mockOnPress = jest.fn();
const props = {
    image: { uri: 'https://example.com/sample-image.png' },
    title: 'Sample Event',
    date: '2024-12-31',
    location: 'New York, USA',
    onPress: mockOnPress,
};
describe('EventCard component',()=>{
    it('for snapshot',()=>{
        render(<EventCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<EventCard {...props}/>);
        expect(screen.getByText('Sample Event')).toBeTruthy();
        expect(screen.getByText('2024-12-31')).toBeTruthy();
        expect(screen.getByText('New York, USA')).toBeTruthy();
    });
    it('for rendering the image',()=>{
        render(<EventCard {...props}/>);
        const cusImage=screen.getByTestId('images');
        expect(cusImage.props.source).toEqual(props.image); 
    });
    it('handle onPress event',()=>{
        render(<EventCard {...props}/>);
        fireEvent.press(screen.getByTestId('event-card'));
        expect(mockOnPress).toHaveBeenCalled();
    });
});