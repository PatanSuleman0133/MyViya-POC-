import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import LoginFrame from "../../src/Components/LoginFrame";
import { LoginMask } from "../../src/Assets/ImagesURLS";


const mockOnpress = jest.fn();
describe('LoginFrame component', () => {
    it('for snapshot', () => {
        render(<LoginFrame onPress={mockOnpress} />);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering', () => {
        render(<LoginFrame onPress={mockOnpress} />);
        expect(screen.getByText('Login')).toBeTruthy();
        expect(screen.getByText('Bill Pay, Promotions, Support & More ')).toBeTruthy();
    });
    it('for image rendering', () => {
        render(<LoginFrame onPress={mockOnpress} />);
        const cusImage = screen.getByTestId('image');
        expect(cusImage.props.source).toBe(LoginMask);
    });
    it('handle onPress event', () => {
        render(<LoginFrame onPress={mockOnpress} />);
        fireEvent.press(screen.getByTestId('frame-button'));
        expect(mockOnpress).toHaveBeenCalled();
    });

});