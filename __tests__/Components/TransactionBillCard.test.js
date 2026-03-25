import React from "react";
import { render,screen } from "@testing-library/react-native";
import TransactionBillCard from "../../src/Components/TransactionBillCard";

const cusImage={ uri: 'https://example.com/image1.png' };
describe('TransactionBillCard component',()=>{
    it('for snapshot',()=>{
       render(<TransactionBillCard image={cusImage}/>);
       expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<TransactionBillCard image={cusImage}/>);
        expect(screen.getByText('Bills')).toBeTruthy();
        expect(screen.getByText('Please select From date and To date ')).toBeTruthy();
        expect(screen.getByTestId('transaction-bill')).toBeTruthy();
    });
    it('for image rendering',()=>{
        render(<TransactionBillCard image={cusImage}/>);
        expect(screen.getByTestId('transaction-bill-image').props.source).toBe(cusImage);
    });
});