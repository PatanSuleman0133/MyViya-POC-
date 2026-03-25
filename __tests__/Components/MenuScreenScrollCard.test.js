import React from "react";
import { render,screen } from "@testing-library/react-native";
import MenuScreenScrollCard from "../../src/Components/MenuScreenScrollCard";
const props={
    service:'demo',
    status:'sample',
    balance:'45',

};
describe('MenuScreenScrollCard component',()=>{
    it('for snapshot',()=>{
        render(<MenuScreenScrollCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<MenuScreenScrollCard {...props}/>);
        expect(screen.getByTestId('menuscree-Scroll')).toBeTruthy();
        expect(screen.getByText('demo')).toBeTruthy();
        expect(screen.getByText('sample')).toBeTruthy();
        expect(screen.getByText('45')).toBeTruthy();
        expect(screen.getByText('Due Balance')).toBeTruthy();
    });
});
