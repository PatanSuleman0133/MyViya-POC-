import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import MyInfoScreenNavCard from "../../src/Components/MyInfoScreenNavCard";
import { Mylocation, Mysecurity, MyMail, Mypassword } from "../../src/Assets/ImagesURLS";

const mockOnpress1 = jest.fn();
const mockOnpress2 = jest.fn();
const mockOnpress3 = jest.fn();
const mockOnpress4 = jest.fn();
const props = {
    email: 'demo',
    address: 'sample',
    onPress1: mockOnpress1,
    onPress2: mockOnpress2,
    onPress3: mockOnpress3,
    onPress4: mockOnpress4,
};
describe('MyInfoScreenNavCard component', () => {
    it('for snapshot',()=>{
        render(<MyInfoScreenNavCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<MyInfoScreenNavCard {...props}/>);
        expect(screen.getByTestId('myinfoscreen-navcard')).toBeTruthy();
        expect(screen.getByText('demo')).toBeTruthy();
        expect(screen.getByText('sample')).toBeTruthy();
        expect(screen.getByText('Email ID')).toBeTruthy();
        expect(screen.getByText('EDIT')).toBeTruthy();
        expect(screen.getByText('Billing Address')).toBeTruthy();
        expect(screen.getByText('Change Password')).toBeTruthy();
        expect(screen.getByText('Security Settings')).toBeTruthy();        
    });
    it('for image renedering',()=>{
        render(<MyInfoScreenNavCard {...props}/>);
        const cusImage1=screen.getByTestId('myinfo-mail');
        const cusImage2=screen.getByTestId('myinfo-location');
        const cusImage3=screen.getByTestId('myinfo-password');
        const cusImage4=screen.getByTestId('myinfo-security');

        expect(cusImage1.props.source).toBe(MyMail);
        expect(cusImage2.props.source).toBe(Mylocation);
        expect(cusImage3.props.source).toBe(Mypassword);
        expect(cusImage4.props.source).toBe(Mysecurity);
    });
    it('handle onPress events',()=>{
        render(<MyInfoScreenNavCard {...props}/>);
        fireEvent.press(screen.getByTestId('myinfo-mail'));
        fireEvent.press(screen.getByTestId('myinfo-location'));
        fireEvent.press(screen.getByTestId('myinfo-password'));
        fireEvent.press(screen.getByTestId('myinfo-security'));
        expect(mockOnpress1).toHaveBeenCalled();
        expect(mockOnpress2).toHaveBeenCalled();
        expect(mockOnpress3).toHaveBeenCalled();
        expect(mockOnpress4).toHaveBeenCalled();
    });

});

