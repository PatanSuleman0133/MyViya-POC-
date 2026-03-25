import React from "react";
import { render,screen } from "@testing-library/react-native";
import InvoiceScreenMiniCard from "../../src/Components/InvoiceScreenMiniCard";

const props={
    accountType:'demo',
    amount:"23",
};
describe('InvoiceScreenMiniCard component',()=>{
    it('for snapshot',()=>{
        render(<InvoiceScreenMiniCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<InvoiceScreenMiniCard {...props}/>);
        expect(screen.getByText('Account Type')).toBeTruthy();
        expect(screen.getByText('demo')).toBeTruthy();
        expect(screen.getByText('Amount Paid')).toBeTruthy();
        expect(screen.getByText('23')).toBeTruthy();
    });
});