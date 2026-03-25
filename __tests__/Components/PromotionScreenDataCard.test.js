import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import PromotionScreenDataCard from "../../src/Components/PromotionScreenDataCard";
import { OfferLogo } from "../../src/Assets/ImagesURLS";

const mockOnPress = jest.fn();
const props = { title: 'Service 1', body: 'Description 1', offer: '20% Off', cost: '100', onPress: mockOnPress };

describe('PromotionScreenDataCard component', () => {
    it('for rendering',()=>{
        render(<PromotionScreenDataCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering', () => {
        render(<PromotionScreenDataCard {...props} />);
        expect(screen.getByText('Service 1')).toBeTruthy();
        expect(screen.getByText('Description 1')).toBeTruthy();
        expect(screen.getByText('20% Off')).toBeTruthy();
        expect(screen.getByText('100')).toBeTruthy();
        expect(screen.getByText('Plans Starting at')).toBeTruthy();
        expect(screen.getByTestId('promotiondatacard-image').props.source).toBe(OfferLogo);
    });
    it('handle onPress',()=>{
        render(<PromotionScreenDataCard {...props}/>);
        fireEvent.press(screen.getByTestId('promotionscreen-datacard'));
        expect(mockOnPress).toHaveBeenCalled();
    });
});