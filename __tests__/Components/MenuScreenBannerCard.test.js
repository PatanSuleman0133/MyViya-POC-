import React from "react";
import { render,screen } from "@testing-library/react-native";
import MenuScreenBannerCard from "../../src/Components/MenuScreenBannerCard";


const props={
    image: { uri: 'https://example.com/image1.png' },
    imageNav: { uri: 'https://example.com/image1.png' },
};
describe('MenuScreenBannerCard component',()=>{
    it('for snapshot',()=>{
        render(<MenuScreenBannerCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for  rendering',()=>{
        render(<MenuScreenBannerCard {...props}/>);
        expect(screen.getByTestId('menuscreen-image1')).toBeTruthy();
        expect(screen.getByTestId('menuscreen-image2')).toBeTruthy();
        expect(screen.getByTestId('menuscreen-Banner')).toBeTruthy();
    });
    it('for image rendering correctly',()=>{
        render(<MenuScreenBannerCard {...props}/>);
        const cusImage1=screen.getByTestId('menuscreen-image1');
        const cusImage2=screen.getByTestId('menuscreen-image2');
        expect(cusImage1.props.source).toEqual(props.image);
        expect(cusImage2.props.source).toEqual(props.imageNav);
    });
});
