import React from "react";
import { render,screen } from "@testing-library/react-native";
import TabBarIcon from "../../src/Components/TabBarIcon";

const props={
    iconOn: { uri: 'https://example.com/image1.png' },
    iconOff: { uri: 'https://example.com/image1.png' },
};
describe('TabBarIcon component',()=>{
    it('for snapshot',()=>{
        render(<TabBarIcon {...props} focused={true}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for renderin the image while focused is true',()=>{
        render(<TabBarIcon {...props} focused={true}/>);
        expect(screen.getByTestId('tabbar-iconimage').props.source).toBe(props.iconOn);
    });
    it('for renderin the image while focused is false',()=>{
        render(<TabBarIcon {...props} focused={false}/>);
        expect(screen.getByTestId('tabbar-iconimage').props.source).toBe(props.iconOff);
    });
});