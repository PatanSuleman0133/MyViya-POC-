import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import PaymentScreenTextCard from "../../src/Components/PaymentScreenTextCard";

const mockOnpress = jest.fn();
const props = {
    onPress: mockOnpress,
    image: { uri: 'https://example.com/image.png' },
    text: "demo",
    heading: 'sample',
};

describe('PaymentScreenTextCard component', () => {
    it('for snapshot',()=>{
        render(<PaymentScreenTextCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering', () => {
        render(<PaymentScreenTextCard {...props} />);
        expect(screen.getByTestId('paymentscreen-testcard')).toBeTruthy();
        expect(screen.getByText('demo')).toBeTruthy();
        expect(screen.getByText('sample')).toBeTruthy();
    });
    it('handle onpress', () => {
        render(<PaymentScreenTextCard {...props} />);
        fireEvent.press(screen.getByTestId('paymentscreentextcard-image'));
        expect(mockOnpress).toHaveBeenCalled();
    });
    it('for image rendering', () => {
        render(<PaymentScreenTextCard {...props} />);
        expect(screen.getByTestId('paymentscreentextcard-image').props.source).toEqual(props.image);
    });
});