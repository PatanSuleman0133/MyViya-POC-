import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import DeleteScreencard from "../../src/Components/DeleteScreencard";
import { DeleteScreen } from "../../src/Assets/ImagesURLS";

const mockOnpress = jest.fn();

describe('DeleteScreencard component', () => {
    it('for Snapshot',()=>{
        render(<DeleteScreencard onPress={mockOnpress}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering', () => {
        render(<DeleteScreencard onPress={mockOnpress} />);
        expect(screen.getByText("We're sorry to hear that you want to delete your account")).toBeTruthy();
        expect(screen.getByText('Are you sure you want to proceed with deleting your MyViya account?')).toBeTruthy();
        expect(screen.getByText("Please note that onces deleted,your account can't be restored")).toBeTruthy();
        expect(screen.getByText('If you wish to use our service again,you will need to create a new account.')).toBeTruthy();
    });
    it('for image rendering', () => {
        render(<DeleteScreencard onPress={mockOnpress} />);
        const Image = screen.getByTestId('image');
        expect(Image.props.source).toBe(DeleteScreen);
    });
    it('for Button Render ', () => {
        render(<DeleteScreencard onPress={mockOnpress} />);
        expect(screen.getByText('Delete')).toBeTruthy();
    });
    it('handle onPress event', () => {
        render(<DeleteScreencard onPress={mockOnpress} />);
        fireEvent.press(screen.getByText('Delete'));
        expect(mockOnpress).toHaveBeenCalled();
    });
});
