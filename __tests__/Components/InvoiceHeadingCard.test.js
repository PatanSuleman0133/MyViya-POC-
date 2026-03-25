import React from "react";
import { render,screen } from "@testing-library/react-native";
import InvoiceHeadingCard from "../../src/Components/InvoiceHeadingCard";

const cusImage={ uri: 'https://example.com/image1.png' };
describe('InvoiceHeadingCard component',()=>{
    it('for snapshot',()=>{
        render(<InvoiceHeadingCard image={cusImage}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<InvoiceHeadingCard image={cusImage}/>);
        expect(screen.getByText('Invoice')).toBeTruthy();
        expect(screen.getByText('ORIGINAL')).toBeTruthy();
    });
    it('for Image rendering',()=>{
        render(<InvoiceHeadingCard image={cusImage}/>);
        const demoImage=screen.getByTestId('card-image');
        expect(demoImage.props.source).toEqual(cusImage);
    });
});