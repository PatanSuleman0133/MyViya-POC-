import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import MenuScreenMenuCard from "../../src/Components/MenuScreenMenuCard";
const mockOnpress=jest.fn();
const props={
    image: { uri: 'https://example.com/image1.png' },
    text:"sample",
    onPress:mockOnpress,
};
describe('MenuScreenMenuCard component',()=>{
    it('for snapshot',()=>{
        render(<MenuScreenMenuCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for renderig',()=>{
        render(<MenuScreenMenuCard {...props}/>);
        expect(screen.getByText('sample')).toBeTruthy();
        expect(screen.getByTestId('menuscree-Menucard')).toBeTruthy();
        expect(screen.getByTestId('menucardimage')).toBeTruthy();
    });
    it('for image rendering',()=>{
        render(<MenuScreenMenuCard {...props}/>);
        const cusImage=screen.getByTestId('menucardimage');
        expect(cusImage.props.source).toEqual(props.image);
    });
    it('handle onPress event',()=>{
        render(<MenuScreenMenuCard {...props}/>);
        fireEvent.press(screen.getByTestId('menucardimage'));
        expect(mockOnpress).toHaveBeenCalled();
    });
});