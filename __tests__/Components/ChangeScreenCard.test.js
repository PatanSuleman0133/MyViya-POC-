import React from "react";
import { render,screen } from "@testing-library/react-native";
import ChangeScreenCard from "../../src/Components/ChangeScreenCard";

const props={
    userId:'2A',
    contact:'123456789',
    image:{ uri: 'https://example.com/image1.png' },
};

describe('ChangeScreenCard',()=>{
    it('for snapshot',()=>{
        render(<ChangeScreenCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for Rendering',()=>{
        render(<ChangeScreenCard {...props}/>);
        expect(screen.getByText('2A')).toBeTruthy();
        expect(screen.getByText('+91 123456789')).toBeTruthy();
    });
    it('for Rendering the image',()=>{
        render(<ChangeScreenCard {...props}/>);
        const cusImage=screen.getByTestId('image');
        expect(cusImage.props.source).toEqual(props.image);
    });
});


