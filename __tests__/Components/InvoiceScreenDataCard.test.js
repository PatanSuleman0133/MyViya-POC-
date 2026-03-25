import React from "react";
import { render,screen } from "@testing-library/react-native";
import InvoiceScreenDataCard from "../../src/Components/InvoiceScreenDataCard";

const props={
    number:'10',
    date:'date',
    dueDate:'duedate',
    totalAmount:'amount',
};
describe('InvoiceScreenDataCard component',()=>{
    it('for snapshot',()=>{
        render(<InvoiceScreenDataCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<InvoiceScreenDataCard {...props}/>);
        expect(screen.getByText('Invoice Number:')).toBeTruthy();
        expect(screen.getByText('10')).toBeTruthy();
        expect(screen.getByText('date')).toBeTruthy();
        expect(screen.getByText('duedate')).toBeTruthy();
        expect(screen.getByText('amount')).toBeTruthy();
        expect(screen.getByText('Invoice Date:')).toBeTruthy();
        expect(screen.getByText('Due Date:')).toBeTruthy();
        expect(screen.getByText('Total amount paid:')).toBeTruthy();
    });
});