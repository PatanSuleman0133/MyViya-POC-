import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import StoreLocationScreenDrop from "../../src/Components/StoreLocationScreenDrop";
import { UpArrow,DownArrow } from "../../src/Assets/ImagesURLS";

const mockOnPress1=jest.fn();
const mockOnPress2=jest.fn();
const props={
    onPress:mockOnPress1,
    onPress2:mockOnPress2,
}
describe('StoreLocationScreenDrop component',()=>{
    it('for snapshot',()=>{
        render(<StoreLocationScreenDrop {...props} isVisible={true}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<StoreLocationScreenDrop {...props} isVisible={true}/>);
        expect(screen.getByText('Within 2 mile')).toBeTruthy();
        expect(screen.getByText('Stores in George town')).toBeTruthy();
        expect(screen.getByText('126 results')).toBeTruthy();
        expect(screen.getByTestId('storelocation-dropimage').props.source).toBe(DownArrow);
        const card=screen.getAllByTestId('storelocation-minicard');
        expect(card.length).toBe(3);
        expect(screen.getAllByTestId('line').length).toBe(2);
    });
    it('handle onPress',()=>{
        render(<StoreLocationScreenDrop {...props} isVisible={true}/>);
        fireEvent.press(screen.getByTestId('storelocation-dropimage'));
        expect(mockOnPress1).toHaveBeenCalled();
    });
    it('for rendering the image when isVisible is false',()=>{
        render(<StoreLocationScreenDrop {...props} isVisible={false}/>);
        expect(screen.getByTestId('storelocation-dropimage').props.source).toBe(UpArrow);
    });
});
