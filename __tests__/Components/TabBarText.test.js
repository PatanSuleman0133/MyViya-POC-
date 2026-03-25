import React from "react";
import { render, screen } from "@testing-library/react-native";
import TabBarText from "../../src/Components/TabBarText";

describe('TabBarText component', () => {
    it('for snapshot',()=>{
        render(<TabBarText focused={true} label={'demo'}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering', () => {
        render(<TabBarText focused={true} label={'demo'} />);
        expect(screen.getByText('demo')).toBeTruthy();
        expect(screen.getByTestId('tabBar-test')).toBeTruthy();
    });
    it('for rendering color change',()=>{
        render(<TabBarText focused={true} label={'demo'}/>);
        expect(screen.getByTestId('tabbar-card')).toHaveStyle({color:'#F36F21'});
    });
    it('for rendering color change',()=>{
        render(<TabBarText focused={false} label={'demo'}/>);
        expect(screen.getByTestId('tabbar-card')).toHaveStyle({color:'#7F7770'});
    });
});