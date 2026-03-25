import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import LocalContentCard from "../../src/Components/LocalContentCard";

const mockOnpress = jest.fn();
const props = {
    image: { uri: 'https://example.com/image1.png' },
    color: 'red',
    mainText: 'main',
    text: 'demo',
    onPress: mockOnpress,
};

describe('LocalContentCard component', () => {
    it('for snapshot',()=>{
        render(<LocalContentCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering', () => {
        render(<LocalContentCard {...props} />);
        expect(screen.getByText('main')).toBeTruthy();
        expect(screen.getByText('demo')).toBeTruthy();
        const button = screen.getByTestId('button');
        expect(button).toHaveStyle({ backgroundColor: 'red' });
    });
    it('for image rendering',()=>{
        render(<LocalContentCard {...props}/>);
        const cusImage=screen.getByTestId('image');
        expect(cusImage.props.source).toEqual(props.image);
    });
    it('handle onPress',()=>{
        render(<LocalContentCard {...props}/>);
        fireEvent.press(screen.getByTestId('button'));
        expect(mockOnpress).toHaveBeenCalled();
    });
});