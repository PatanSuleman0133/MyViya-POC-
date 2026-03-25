import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import MinisocialMediaCard from "../../src/Components/MinisocialMediaCard";

describe('MiniSocialMediaCard component',()=>{
    const props={
        image: { uri: 'https://example.com/image1.png' },
        name:'suleman',

    };
    it('For snapshot',()=>{
        render(<MinisocialMediaCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    
    it('For Rendering',()=>{
        const customName='suleman';
        const customImage = { uri: 'https://example.com/actor.png' };
        render(<MinisocialMediaCard image={customImage} name={customName}/>);
        expect(screen.getByText('suleman')).toBeTruthy();
        const image=screen.getByTestId('card-image');
        expect (image.props.source).toBe(customImage);
    });
});