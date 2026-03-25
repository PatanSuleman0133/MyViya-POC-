import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import LocalEventCard from "../../src/Components/LocalEventCard";
import { Image1,Image2,Image3 } from "../../src/Assets/ImagesURLS";

const mockOnpress=jest.fn();
describe('LocalEventCard component',()=>{
    it('for snapshot',()=>{
        render(<LocalEventCard onPress={mockOnpress}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for Rendering',()=>{
        render(<LocalEventCard onPress={mockOnpress}/>);
        expect(screen.getByText('Local Events')).toBeTruthy();
    });
    it('handle onPress',()=>{
        render(<LocalEventCard onPress={mockOnpress}/>);
        fireEvent.press(screen.getByTestId('button'));
        expect(mockOnpress).toHaveBeenCalled();
    });
    
    it('renders the images correctly', () => {
        render(<LocalEventCard onPress={mockOnpress}/>);
        const images = screen.getAllByTestId('cusImage');

        expect(images[0].props.source).toEqual(Image1); 
        expect(images[1].props.source).toEqual(Image2); 
        expect(images[2].props.source).toEqual(Image3); 
        expect(images[3].props.source).toEqual(Image1); 
        expect(images[4].props.source).toEqual(Image2); 
        expect(images[5].props.source).toEqual(Image3); 
    });
    
});