import React from "react";
import { render,screen } from "@testing-library/react-native";
import PayBillScreenPartPay from "../../src/Components/PayBillScreenPartPay";

describe('PayBillScreenPartPay component',()=>{
    it('for snapshot',()=>{
        render(<PayBillScreenPartPay amount={'23'}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<PayBillScreenPartPay amount={'34'}/>);
        expect(screen.getByText('PAY(Partpayment)')).toBeTruthy();
        expect(screen.getByText('34')).toBeTruthy();
    });
});