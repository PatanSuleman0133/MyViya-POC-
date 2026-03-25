import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import MyplanScreen2imageCard from "../../src/Components/MyplanScreen2imageCard";

const mockOnpress = jest.fn();
const props = {
    image: { uri: 'https://example.com/image1.png' },
    text: "demo",
    onPress: mockOnpress,
};
describe('MyplanScreen2imageCard component', () => {
    it('for snapshot',()=>{
        render(<MyplanScreen2imageCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering', () => {
        render(<MyplanScreen2imageCard {...props} />);
        expect(screen.getByText('demo')).toBeTruthy();
    });
    it('for image rendering', () => {
        render(<MyplanScreen2imageCard {...props} />);
        const cusImage = screen.getByTestId('myplan2screen-image');
        expect(cusImage.props.source).toEqual(props.image);
    });
    it('handle onPress', () => {
        render(<MyplanScreen2imageCard {...props} />);
        fireEvent.press(screen.getByTestId('myplan2screen-imagecard'));
        expect(mockOnpress).toHaveBeenCalled();
    });
});