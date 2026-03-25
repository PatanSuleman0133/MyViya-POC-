import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import StoreLocationScreenSearchCard from "../../src/Components/StoreLocationScreenSearchCard";

const mockOnPress = jest.fn();
const props = {
    search: { uri: 'https://example.com/image1.png' },
    navigation: { uri: 'https://example.com/image1.png' },
    text: "demo",
    onPress: mockOnPress,
};

describe('StoreLocationScreenSearchCard component', () => {
    it('for snapshot',()=>{
        render(<StoreLocationScreenSearchCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering', () => {
        render(<StoreLocationScreenSearchCard {...props}/>);
        expect(screen.getByTestId('storeLocation-search')).toBeTruthy();
        expect(screen.getByText('demo')).toBeTruthy();
    });
    it('for image rendering',()=>{
        render(<StoreLocationScreenSearchCard {...props}/>);
        expect(screen.getByTestId('search-image').props.source).toBe(props.search);
        expect(screen.getByTestId('nav-image').props.source).toBe(props.navigation);
    });
    it('handle onPress',()=>{
        render(<StoreLocationScreenSearchCard {...props}/>);
        fireEvent.press(screen.getByTestId('search-image'));
        expect(mockOnPress).toHaveBeenCalled();
    });
});