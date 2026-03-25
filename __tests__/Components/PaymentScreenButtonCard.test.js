import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import PaymentScreenButtonCard from "../../src/Components/PaymentScreenButtonCard";

const mockOnpress = jest.fn();

describe('PaymentScreenButtonCard component', () => {
    const cusImage = { uri: 'https://example.com/image.png' };
    it('for snapshot',()=>{
        render(<PaymentScreenButtonCard 
            image={cusImage}
            text1="Sample Text 1"
            text2="Sample Text 2"
            onPress={mockOnpress} />);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering when image is present and rendering image', () => {
        render(<PaymentScreenButtonCard
            image={cusImage}
            text1="Sample Text 1"
            onPress={mockOnpress} />);
        expect(screen.getByTestId('paymentscreen-buttoncard')).toBeTruthy();
        expect(screen.getByTestId('paymentscreem-buttonimage')).toBeTruthy();
        expect(screen.getByText('Sample Text 1')).toBeTruthy();
        expect(screen.getByText('GO')).toBeTruthy();
        expect(screen.getByTestId('paymentscreem-buttonimage').props.source).toEqual(cusImage);
    });
    it('for rendering when image is not present and handle onPress', () => {
        render(<PaymentScreenButtonCard
            text1="Sample Text 1"
            text2="Sample Text 2"
            onPress={mockOnpress}
        />);
        expect(screen.getByText('Sample Text 1')).toBeTruthy();
        expect(screen.getByText('Sample Text 2')).toBeTruthy();
        fireEvent.press(screen.getByText('Sample Text 1'));
        expect(mockOnpress).toHaveBeenCalled();
    });
});