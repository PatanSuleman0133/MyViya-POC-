import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import PromotionScreenCard from "../../src/Components/PromotionScreenCard";

const mockOnPress=jest.fn();
const mockData = [
    { id: 1, title: 'Service 1', body: 'Description 1', offer: '20% Off', cost: '100' },
    { id: 2, title: 'Service 2', body: 'Description 2', offer: '30% Off', cost: '200' },
];
describe('PromotionScreenCard component',()=>{
    it('for snapshot',()=>{
        render(<PromotionScreenCard data={mockData} onPress={mockOnPress}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('renders the correct number of cards', () => {
        render(
            <PromotionScreenCard data={mockData} onPress={mockOnPress} />
        );
        expect(screen.getAllByTestId('promotionscreen-datacard')).toHaveLength(mockData.length);
    });
    it('for rendering',()=>{
        render(<PromotionScreenCard data={mockData} onPress={mockOnPress}/>);
        expect(screen.getByText('All Services')).toBeTruthy();
    });
    it('calls the onPress function when a card is pressed', () => {
        render(
            <PromotionScreenCard data={mockData} onPress={mockOnPress} />
        );
        fireEvent.press(screen.getAllByTestId('promotionscreen-datacard')[0]);
        expect(mockOnPress).toHaveBeenCalled();
    });
});