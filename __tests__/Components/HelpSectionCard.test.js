import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import HelpSectionCard from "../../src/Components/HelpSectionCard";

const mockOnpress=jest.fn();
const props={
    title:'khan',
    image: { uri: 'https://example.com/image1.png' },
    onPress:mockOnpress,
};
describe('HelpSectionCard component',()=>{
    it('for snapshot',()=>{
        render(<HelpSectionCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<HelpSectionCard {...props}/>);
        expect(screen.getByText('khan')).toBeTruthy();
        const cusImage=screen.getByTestId('image');
        expect(cusImage.props.source).toEqual(props.image);
    });
    it('handle onPress',()=>{
        render(<HelpSectionCard {...props}/>);
        fireEvent.press(screen.getByTestId('button'));
        expect(mockOnpress).toHaveBeenCalled();
    });
});