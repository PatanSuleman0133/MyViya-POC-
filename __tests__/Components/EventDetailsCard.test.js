import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import EventDetailsCard from "../../src/Components/EventDetailsCard";

const props={
    image: { uri: 'https://example.com/image1.png' },
    dateImage:{ uri: 'https://example.com/image2.png' },
    addressImage: { uri: 'https://example.com/image1.png' },
    title:'title',
    body:'body',
    btnName:'name',
    day:'day',
    time:'time',
    area:'area',
    place:'place',
}

describe('EventDetailsCard component',()=>{
    it('for snapshot',()=>{
        render(<EventDetailsCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<EventDetailsCard {...props}/>);
        expect(screen.getByText('title')).toBeTruthy();
        expect(screen.getByText('body')).toBeTruthy();
        expect(screen.getByText('day')).toBeTruthy();
        expect(screen.getByText('time')).toBeTruthy();
        expect(screen.getByText('area')).toBeTruthy();
        expect(screen.getByText('place')).toBeTruthy();
        expect(screen.getByText('name')).toBeTruthy();  
    });
    it('for image rendering',()=>{
        render(<EventDetailsCard {...props}/>);
        const cusImage=screen.getByTestId('image');
        const cusImage1=screen.getByTestId('image1');
        const cusImage2=screen.getByTestId('image2');
       
        expect(cusImage.props.source).toEqual(props.image);
        expect(cusImage1.props.source).toEqual(props.dateImage);
        expect(cusImage2.props.source).toEqual(props.addressImage);
    });
});