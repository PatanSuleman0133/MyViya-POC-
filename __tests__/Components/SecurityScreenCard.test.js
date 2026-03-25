import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import SecurityScreenCard from "../../src/Components/SecurityScreenCard";

const props={
    image: { uri: 'https://example.com/image.png' },
    heading:"demo",
    text:"sample",
};
describe('SecurityScreenCard component',()=>{
    it('for snapshot',()=>{
        render(<SecurityScreenCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<SecurityScreenCard {...props} />);
        expect(screen.getByText('demo')).toBeTruthy();
        expect(screen.getByText('sample')).toBeTruthy();
        expect(screen.getByTestId('card-switch')).toBeTruthy();
        expect(screen.getByTestId('card-switch').props.value).toBe(false);
    });
    it('for image rendering',()=>{
        render(<SecurityScreenCard {...props}/>);
        expect(screen.getByTestId('securityscreencard-image').props.source).toEqual(props.image);
    });
    it('handle toggle the switch',()=>{
        render(<SecurityScreenCard {...props}/>);
       
        const switchElement = screen.getByTestId('card-switch');
        expect(switchElement.props.value).toBe(false);

        //toggle
        fireEvent(switchElement, 'valueChange', true);
        expect(switchElement.props.value).toBe(true);

        //toggle back
        fireEvent(switchElement, 'valueChange', false);
        expect(switchElement.props.value).toBe(false);
    });
});