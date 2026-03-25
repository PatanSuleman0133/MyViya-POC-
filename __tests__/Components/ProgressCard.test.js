import React from "react";
import { render,screen  } from "@testing-library/react-native";
import ProgressCard from "../../src/Components/ProgressCard";

const props={
    image: { uri: 'https://example.com/image.png' },
    text:"demo",
};
describe('ProgressCard component',()=>{
    it('for snapshot',()=>{
        render(<ProgressCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<ProgressCard {...props}/>);
        expect(screen.getByText('demo')).toBeTruthy();
        expect(screen.getByTestId('progresscard-image').props.source).toEqual(props.image);
    }); 
});