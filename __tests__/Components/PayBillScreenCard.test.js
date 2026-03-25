import React from "react";
import { render,screen} from "@testing-library/react-native";
import PayBillScreenCard from "../../src/Components/PayBillScreenCard";
const props={
    amount:"34",
    contact:"1234",
    service:"demo",
};
describe('PayBillScreenCard component',()=>{
    it('for snapshot',()=>{
        render(<PayBillScreenCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<PayBillScreenCard {...props}/>);
        expect(screen.getByText('34')).toBeTruthy();
        expect(screen.getByText('1234')).toBeTruthy();
        expect(screen.getByText('demo')).toBeTruthy();
        expect(screen.getByText('Bill amount')).toBeTruthy();
    });
});