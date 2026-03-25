import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import LocalEventMiniCard from "../../src/Components/LocalEventMiniCard";

const props={
    image: { uri: 'https://example.com/image1.png' },
    text:"demo",
};

describe('LocalEventMiniCard component',()=>{
    it('for snapshot',()=>{
        render(<LocalEventMiniCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<LocalEventMiniCard {...props}/>);
        expect(screen.getByText('demo')).toBeTruthy();
        const cusImage=screen.getByTestId('image');
        expect(cusImage.props.source).toEqual(props.image);
    });
});