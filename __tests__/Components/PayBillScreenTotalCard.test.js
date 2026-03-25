import React from "react";
import { render,screen } from "@testing-library/react-native";
import PayBillScreenTotalCard from "../../src/Components/PayBillScreenTotalCard";

describe('PayBillScreenTotalCard component',()=>{
    it('for snapshot',()=>{
        render(<PayBillScreenTotalCard amount={'23'}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<PayBillScreenTotalCard amount={'56'}/>);
        expect(screen.getByText('56')).toBeTruthy();
        expect(screen.getByText('TOTAL AMOUNT')).toBeTruthy();
    });
});