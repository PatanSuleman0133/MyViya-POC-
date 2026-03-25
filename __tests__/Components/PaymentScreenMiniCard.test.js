import React from "react";
import { render,screen } from "@testing-library/react-native";
import PaymentScreenMiniCard from "../../src/Components/PaymentScreenMiniCard";

const props={
    date:"date",
    reference:"reference",
    status:'status',
    amount:"50",
    type:"free",
};
describe('PaymentScreenMiniCard component',()=>{
    it('for snapshot',()=>{
        render(<PaymentScreenMiniCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<PaymentScreenMiniCard {...props}/>);
        expect(screen.getByTestId('paymentscreen-minicard')).toBeTruthy();
        expect(screen.getByText('Date')).toBeTruthy();
        expect(screen.getByText('date')).toBeTruthy();
        expect(screen.getByText('Reference')).toBeTruthy();
        expect(screen.getByText('reference')).toBeTruthy();
        expect(screen.getByText('Amount')).toBeTruthy();
        expect(screen.getByText('50')).toBeTruthy();
        expect(screen.getByText('Type')).toBeTruthy();
        expect(screen.getByText('free')).toBeTruthy();
        expect(screen.getByText('Status')).toBeTruthy();
        expect(screen.getByText('status')).toBeTruthy();
    });
});