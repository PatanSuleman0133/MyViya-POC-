import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import MyPlanScreenCard from "../../src/Components/MyPlanScreenCard";
const mockOnpress = jest.fn();
const props = {
    image: { uri: 'https://example.com/image1.png' },
    text: "demo",
    heading:'sample',
    onPress: mockOnpress,
};
describe('MyPlanScreenCard component',()=>{
    it('for snapshot',()=>{
        render(<MyPlanScreenCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<MyPlanScreenCard {...props}/>);
        expect(screen.getByText('demo')).toBeTruthy();
        expect(screen.getByText('sample')).toBeTruthy();
        expect(screen.getByText('VIEW')).toBeTruthy();
    });
    it('for image rendering',()=>{
        render(<MyPlanScreenCard {...props}/>);
        expect(screen.getByTestId('myplanscreen-image').props.source).toEqual(props.image);
    });
    it('handle onPress',()=>{
        render(<MyPlanScreenCard {...props}/>);
        fireEvent.press(screen.getByText('VIEW'));
        expect(mockOnpress).toHaveBeenCalled();
    });
});