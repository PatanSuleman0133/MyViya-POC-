import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import PayBillPop from "../../src/Components/PayBillPop";

const mockOnpress=jest.fn();
const props={
    btnName:'name',
    onPress:mockOnpress,
    amount:'45',
};

describe('PayBillPop component',()=>{
    it('for snapshot',()=>{
        render(<PayBillPop {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<PayBillPop {...props}/>);
        expect(screen.getByTestId('login-button')).toBeTruthy();
        expect(screen.getByText('Enter partpay amount')).toBeTruthy();
        expect(screen.getByText('Postpaid')).toBeTruthy();
        expect(screen.getByText('45')).toBeTruthy();
        expect(screen.getByText('name')).toBeTruthy();
    });
    it('handle onPress',()=>{
        render(<PayBillPop {...props}/>);
        fireEvent.press(screen.getByTestId('login-button'));
        expect(mockOnpress).toHaveBeenCalled();
    });
});