import React from "react";
import { render, screen } from "@testing-library/react-native";
import MyPlanScreen2Card from "../../src/Components/MyPlanScreen2Card";

const props = {
    image: { uri: 'https://example.com/image1.png' },
    heading: 'demo',
    text: "sample",
};

describe('MyPlanScreen2Card component',()=>{
    it('for snapshot',()=>{
        render(<MyPlanScreen2Card {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<MyPlanScreen2Card {...props}/>);
        expect(screen.getByTestId('myplanscreen2-card')).toBeTruthy();
        expect(screen.getByText('demo')).toBeTruthy();
        expect(screen.getByText('sample')).toBeTruthy();
    });
    it('for image rendering',()=>{
        render(<MyPlanScreen2Card {...props}/>);
        const cusImage=screen.getByTestId('myplan-screen2cardimage');
        expect(cusImage.props.source).toEqual(props.image);
    });
});