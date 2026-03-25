import React from "react";
import { render,screen } from "@testing-library/react-native";
import PaymentScreenBigCard from "../../src/Components/PaymentScreenBigCard";

const props={
    date:"date",
    reference:"reference",
    status:'status',
    amount:"50",
    type:"free",
};
describe('PaymentScreenBigCard component',()=>{
    it('for snapshot',()=>{
        render(<PaymentScreenBigCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<PaymentScreenBigCard {...props} />);
        const miniCards = screen.getAllByTestId('paymentscreen-minicard');
        expect(miniCards.length).toBe(3);
    });
});