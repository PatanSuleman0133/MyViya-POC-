import React from "react";
import { render, screen } from "@testing-library/react-native";
import MyInfoScreenDataCard from "../../src/Components/MyInfoScreenDataCard";

const props = {
    userid: '1234',
    contact: "1234567",
    firstName: "suleman",
    lastName: 'khan',
    customerNumber: "123456",
};
describe('MyInfoScreenDataCard component', () => {
    it('for snapshot',()=>{
        render(<MyInfoScreenDataCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for renedering', () => {
        render(<MyInfoScreenDataCard {...props} />);
        expect(screen.getByTestId('myinfo-datacard')).toBeTruthy();
        expect(screen.getByText('1234')).toBeTruthy();
        expect(screen.getByText('+91 1234567')).toBeTruthy();
        expect(screen.getByText('suleman')).toBeTruthy();
        expect(screen.getByText('khan')).toBeTruthy();
        expect(screen.getByTestId('customer-number')).toBeTruthy();
        expect(screen.getByTestId('sequence-number')).toBeTruthy();
        expect(screen.getByText('First name')).toBeTruthy();
        expect(screen.getByText('Last name')).toBeTruthy();
        expect(screen.getByText('Customer Number')).toBeTruthy();
        expect(screen.getByText('Sequence Number')).toBeTruthy();
    });
});