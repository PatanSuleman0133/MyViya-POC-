import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import LiveEventCard from "../../src/Components/LiveEventsCard";
import { LiveEvents } from "../../src/Assets/ImagesURLS";

const mockOnpress=jest.fn();
describe('LiveEventCard component',()=>{
    it('for snapshot',()=>{
        render(<LiveEventCard onPress={mockOnpress} />);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering the image',()=>{
        render(<LiveEventCard onPress={mockOnpress}/>);
        const cusImage=screen.getByTestId('cus-image');
        expect(cusImage.props.source).toBe(LiveEvents);
    });
    it('handle onPress',()=>{
        render(<LiveEventCard onPress={mockOnpress}/>);
        fireEvent.press(screen.getByTestId('cus-button'));
        expect(mockOnpress).toHaveBeenCalled();
    });
});