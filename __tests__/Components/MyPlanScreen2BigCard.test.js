import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import MyPlanScreen2BigCard from "../../src/Components/MyPlanScreen2BigCard";


const props={
    image: { uri: 'https://example.com/image1.png' },
    heading:'demo',
    text:"sample",
    rate:'44',
    description:'description',
};

describe('MyPlanScreen2BigCard component',()=>{
    it('for snapshot',()=>{
        render(<MyPlanScreen2BigCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });

    it('for rendering',()=>{
        render(<MyPlanScreen2BigCard {...props}/>);
        expect(screen.getByTestId('myplanscree2b-card')).toBeTruthy();
        expect(screen.getByText('Current plan')).toBeTruthy();
        expect(screen.getByText('Plan Rate')).toBeTruthy();
        expect(screen.getByText('44')).toBeTruthy();
        expect(screen.getByText('Plan Description')).toBeTruthy();
        expect(screen.getByText('description')).toBeTruthy(); 
    });
    it('for rendering the card',()=>{
        render(<MyPlanScreen2BigCard {...props}/>);
        expect(screen.getByTestId('myplanscreen2-card')).toBeTruthy();
    });
});