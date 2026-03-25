import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import TermsAndHelp from "../../src/Components/TermsAndHelp";
import { Terms,QuestionMark } from "../../src/Assets/ImagesURLS";

const mockOnPress=jest.fn();
describe('TermsAndHelp component',()=>{
    it('for snapshot',()=>{
        render(<TermsAndHelp onPress={mockOnPress}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<TermsAndHelp onPress={mockOnPress} />);
        expect(screen.getByTestId('terms-help')).toBeTruthy();
        expect(screen.getByText('Terms & Conditions')).toBeTruthy();
        expect(screen.getByText('Help Section')).toBeTruthy();
    });
    it('for rendering image',()=>{
        render(<TermsAndHelp onPress={mockOnPress}/>);
        expect(screen.getByTestId('term-image').props.source).toBe(Terms);
        expect(screen.getByTestId('help-image').props.source).toBe(QuestionMark);
    });
    it('handle onPress',()=>{
        render(<TermsAndHelp onPress={mockOnPress}/>);
        fireEvent.press(screen.getByTestId('term-image'));
        fireEvent.press(screen.getByTestId('help-image'));
        expect(mockOnPress).toHaveBeenCalled();
        expect(mockOnPress).toHaveBeenCalled();
    });
});