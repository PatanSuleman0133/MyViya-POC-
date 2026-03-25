import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import PayBillPaymentCard from "../../src/Components/PayBillPaymentCard";

const mockOnpress = jest.fn();
const props = {
    image: { uri: 'https://example.com/image1.png' },
    text: "demo",
    onPress: mockOnpress,
};

describe('PayBillPaymentCard component', () => {
    it('for snapshot', () => {
        render(<PayBillPaymentCard {...props} />);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering', () => {
        render(<PayBillPaymentCard {...props} />);
        expect(screen.getByText('demo')).toBeTruthy();
    });
    it('for image rendering', () => {
        render(<PayBillPaymentCard {...props} />);
        expect(screen.getByTestId('paybill-image').props.source).toEqual(props.image);
    });
    it('handle onPress', () => {
        render(<PayBillPaymentCard {...props} />);
        fireEvent.press(screen.getByTestId('paybill-button'));
        expect(mockOnpress).toHaveBeenCalled();
    });
    it('for color change if clicked is true', () => {
        render(<PayBillPaymentCard {...props} clicked={true} />);
        expect(screen.getByTestId('dot')).toHaveStyle({ backgroundColor: '#F36F21' });
    });
    it('for color change if clicked is false', () => {
        render(<PayBillPaymentCard {...props} clicked={false} />);
        expect(screen.getByTestId('dot')).toHaveStyle({ backgroundColor: '#eee' });
    });
    
});