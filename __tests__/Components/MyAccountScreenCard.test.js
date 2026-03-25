import React from "react";
import { render, screen } from "@testing-library/react-native";
import MyAccountScreenCard from "../../src/Components/MyAccountScreenCard";

const props = {
    image: { uri: 'https://example.com/image1.png' },
    heading: 'demo',
    text: "sample",
};
describe('MyAccountScreenCard component', () => {
    it('for snapshot',()=>{
        render(<MyAccountScreenCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });

    it('for rendering', () => {
        render(<MyAccountScreenCard {...props} />);
        expect(screen.getByTestId('myaccount-screencard')).toBeTruthy();
        expect(screen.getByText('demo')).toBeTruthy();
        expect(screen.getByText('sample')).toBeTruthy();
    });
    it('for image rendering', () => {
        render(<MyAccountScreenCard {...props} />);
        expect(screen.getByTestId('myaccountscreencard-image').props.source).toEqual(props.image);
    });
});