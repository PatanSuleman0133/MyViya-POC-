import React from "react";
import { render,screen } from "@testing-library/react-native";
import TransactionScreenLine from "../../src/Components/TransactionScreenLine";

describe('TransactionScreenLine component',()=>{
    it('for snapshot',()=>{
        render(<TransactionScreenLine/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<TransactionScreenLine/>);
        expect(screen.getByTestId('transaction-line')).toBeTruthy();
    });
});